
import { useEffect, useState } from 'react'
import { useApp } from '../../context/AppContext'
import styles from './Profile.module.css'

function Profile() {
    const { profile, updateProfile, theme, toggleTheme } = useApp()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        university: '',
    })


    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState('')

    useEffect(() => {
        if (profile) {
            setFormData({
                name: profile.name || '',
                email: profile.email || '',
                university: profile.university || '',
            })
        }
    }, [profile])

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSaving(true)
        setMessage('')

        try {
            await updateProfile(formData)
            setMessage('Profile updated successfully!')
        } catch (error) {
            setMessage('Failed to update profile.')
        } finally {
            setSaving(false)
        }
    }

    if (!profile) {
        return <p>Loading profile...</p>
    }

    return (
        <section className={styles.profilePage}>
            <h1>My Profile</h1>

            <div className={styles.themeControl}>
                <span>Current Theme: {theme}</span>

                <button type="button" onClick={toggleTheme}>
                    Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
                </button>
            </div>

            <form className={styles.profileForm} onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Full Name</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="university">University</label>
                    <input
                        id="university"
                        name="university"
                        type="text"
                        value={formData.university}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit" disabled={saving}>
                    {saving ? 'Saving...' : 'Save Changes'}
                </button>

                {message && <p role="status">{message}</p>}
            </form>

        </section>
    )
}

export default Profile
