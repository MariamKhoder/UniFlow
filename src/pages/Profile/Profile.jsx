import { useEffect, useState } from 'react'
import { useApp } from '../../context/AppContext'
import styles from './Profile.module.css'

const fromProfile = (profile) => ({
    name: profile?.name || '',
    email: profile?.email || '',
    university: profile?.university || '',
    major: profile?.major || '',
})

function Profile() {
    const { profile, updateProfile, theme, toggleTheme } = useApp()

    const [formData, setFormData] = useState(fromProfile(null))
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState('')

    useEffect(() => {
        if (profile) {
            setFormData(fromProfile(profile))
        }
    }, [profile])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleCancel = () => {
        setFormData(fromProfile(profile))
        setMessage('')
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

    // Toggle only when the user clicks the mode that is NOT active
    const chooseTheme = (mode) => {
        if (mode !== theme) toggleTheme()
    }

    if (!profile) {
        return <p>Loading profile...</p>
    }

    return (
        <section className={styles.profilePage}>
            <h1 className={styles.title}>Your profile.</h1>
            <p className={styles.subtitle}>
                Keep your personal and academic information up to date.
            </p>

            {/* Card 1: Profile information */}
            <form className={styles.card} onSubmit={handleSubmit}>
                <h2 className={styles.cardTitle}>Profile information</h2>
                <p className={styles.cardHint}>
                    The basics that make this workspace yours.
                </p>

                <div className={styles.grid}>
                    <div className={styles.field}>
                        <label htmlFor="name">Full name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="email">Email address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="university">University</label>
                        <input
                            id="university"
                            name="university"
                            type="text"
                            value={formData.university}
                            onChange={handleChange}
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="major">Major</label>
                        <input
                            id="major"
                            name="major"
                            type="text"
                            value={formData.major}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className={styles.actions}>
                    {message && (
                        <p className={styles.status} role="status">
                            {message}
                        </p>
                    )}
                    <button
                        type="button"
                        className={styles.btn}
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className={`${styles.btn} ${styles.btnPrimary}`}
                        disabled={saving}
                    >
                        {saving ? 'Saving...' : 'Save changes'}
                    </button>
                </div>
            </form>

            {/* Card 2: Appearance */}
            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Appearance</h2>
                <p className={styles.cardHint}>
                    Choose how UniFlow looks for you.
                </p>

                <div className={styles.themeRow}>
                    <div>
                        <strong>Theme</strong>
                        <small>Switch between light and dark mode.</small>
                    </div>

                    <div className={styles.toggle} role="group" aria-label="Theme">
                        <button
                            type="button"
                            className={theme === 'light' ? styles.on : ''}
                            onClick={() => chooseTheme('light')}
                            aria-label="Light mode"
                            aria-pressed={theme === 'light'}
                        >
                            ☀
                        </button>
                        <button
                            type="button"
                            className={theme === 'dark' ? styles.on : ''}
                            onClick={() => chooseTheme('dark')}
                            aria-label="Dark mode"
                            aria-pressed={theme === 'dark'}
                        >
                            ☾
                        </button>
                    </div>
                </div>
            </section>
        </section>
    )
}

export default Profile