import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
    const [username, setUsername] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Password Validation Pattern: At least one letter, one digit, one special char, min 8 chars
        const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

        if (!passwordPattern.test(password)) {
            alert("Password must contain at least 8 characters, including letters, digits, and special characters.");
            return;
        }

        try {
            await axios.post('https://netflix-clone-3-1umz.onrender.com/api/auth/register', {
                username,
                email,
                password,
            });
            alert("Account creation successful");
            navigate('/login');
        } catch (error) {
            console.log(error);
            if (error.response && error.response.data && error.response.data.message) {
                alert(error.response.data.message);
            } else {
                alert("Account creation failed. Please try again.");
            }
        }
    };

    return (
        <div className='w-full h-screen'>
            <img
                className='hidden sm:block absolute w-full h-full object-cover'
                src='https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg'
                alt='/'
            />
            <div className='bg-black/60 fixed top-0 left-0 w-full h-screen'></div>
            <div className='fixed w-full px-4 py-24 z-50'>
                <div className='max-w-[450px] h-[600px] mx-auto bg-black/75 text-white'>
                    <div className='max-w-[320px] mx-auto py-16'>
                        <h1 className='text-3xl font-bold'>Sign Up</h1>
                        <form onSubmit={handleSubmit} className='w-full flex flex-col py-4'>
                            <input
                                onChange={(e) => setUsername(e.target.value)}
                                className='p-3 my-2 bg-gray-700 rouded'
                                type='text'
                                placeholder='Username'
                                autoComplete='username'
                                required
                            />
                            <input
                                onChange={(e) => setEmail(e.target.value)}
                                className='p-3 my-2 bg-gray-700 rouded'
                                type='email'
                                placeholder='Email'
                                autoComplete='email'
                                required
                            />
                            <input
                                onChange={(e) => setPassword(e.target.value)}
                                className='p-3 my-2 bg-gray-700 rouded'
                                type='password'
                                placeholder='Password'
                                autoComplete='new-password'
                                required
                            />
                            <p className="text-xs text-gray-400 mb-4">
                                Password must contain letters, digits, and special characters.
                            </p>
                            <button className='bg-red-600 py-3 my-6 rounded font-bold'>
                                Sign Up
                            </button>
                            <div className='flex justify-between items-center text-sm text-gray-600'>
                                <p>
                                    <input className='mr-2' type='checkbox' />
                                    Remember me
                                </p>
                                <p>Need Help?</p>
                            </div>
                            <p className='py-8'>
                                <span className='text-gray-600'>Already subscribed to Netflix?</span>{' '}
                                <Link to='/login'>Sign In</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
