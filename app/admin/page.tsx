"use client"
import React, { useState } from 'react';
import { loginUser } from '../_lib/auth';
import { useRouter } from 'next/navigation';
import { Doodle } from '../_components/neo/Doodles';
import { Sticker, Hl } from '../_components/neo/SectionHeading';

function Page() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const router = useRouter();
    const validateForm = () => {
        if (!email || !password) {
            setErrorMessage('Please fill in all fields.');
            return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setErrorMessage('Please enter a valid email address.');
            return false;
        }
        return true;
    };

    const handleLogin = async (e: any) => {
        e.preventDefault();
        setErrorMessage('');

        if (!validateForm()) return;

        setLoading(true);
        try {
            await loginUser(email, password);
            router.replace('/dashboard');
        } catch (error: any) {
            setErrorMessage(error.message || 'An error occurred during login.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="nb-theme relative flex h-[100vh] max-h-[100vh] items-center justify-center overflow-hidden bg-nb-lavender px-4">
            <Doodle kind="sparkle" className="left-[10%] top-[14%] w-12 sm:w-16" color="text-nb-lime" rotate={-12} />
            <Doodle kind="star" className="bottom-[14%] right-[12%] w-12 sm:w-14" color="text-nb-primary" rotate={10} delay={1.2} />
            <Doodle kind="squiggle" className="right-[16%] top-[18%] hidden w-20 sm:block" color="text-nb-pop" delay={0.5} />
            <Doodle kind="circle" className="bottom-[18%] left-[14%] hidden w-16 sm:block" color="text-nb-green" motion="spin" />
            <div className="nb-card relative z-10 w-full max-w-md bg-nb-bg">
                <form onSubmit={handleLogin} className="p-7 mx-auto">
                    <div className="mb-9">
                        <Sticker tilt={-3}>Admin</Sticker>
                        <h1 className="nb-display mt-4 text-start text-5xl">
                            Welcome <Hl tone="purple">Back</Hl>
                        </h1>
                    </div>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="nb-input mb-6 h-12 text-lg"
                        placeholder="Admin Email"
                    />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="nb-input mb-6 h-12 text-lg"
                        placeholder="Password"
                    />
                    {errorMessage && (
                        <p role="alert" className="mb-4 rounded-xl border-2.5 border-nb-ink bg-nb-pink px-3 py-2 text-sm font-semibold text-nb-ink">{errorMessage}</p>
                    )}
                    <div className="flex items-center justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className={`nb-btn mt-2 h-12 min-w-24 ${loading ? 'cursor-not-allowed bg-nb-lavender text-nb-ink opacity-70' : 'nb-btn-primary cursor-pointer'
                                }`}
                        >
                            {loading ? 'Loading...' : 'Login'}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}

export default Page;