import React, { useEffect, useState } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useSelector } from "react-redux";
import userAxios from '../Utils/axios';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../../Redux/reducer/UserSlice'
import { useDispatch } from "react-redux";


type RootState = {
    user: {
        value: {
            id: string | null;
            name: string | null;
            email: string | null;
            image: string | null;
            verified: string | null;
            access_token: string;

        };
    };
};

const AccountPage = () => {
    const [name, setName] = useState('John Doe'); // Initial name value
    const [pushNotification, setPushNotification] = useState(true); // State for push notifications
    const [emailNotification, setEmailNotification] = useState(true); // State for email notifications
    const [activeSection, setActiveSection] = useState('account'); // To control which section is shown
    const [interestedInCard, setInterestedInCard] = useState(null);
    const [userData, setUserData] = useState(null);
    const userdata = useSelector((state: RootState) => state.user.value);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const fetchUserdata = async () => {
        try {
            const response = await userAxios.get('/getprofile?id=' + userdata.id);
            setUserData(response.data.profiledata);
            console.log(response.data.profiledata);
            setPushNotification(response.data.profiledata.pushNotification); // Set initial notification state
            setEmailNotification(response.data.profiledata.emailNotification);

        } catch (err) {
            console.error("Error fetching profile data:", err);
        }
    };

    useEffect(() => {
        if (userdata.id) {
            fetchUserdata();
        }
    }, [userdata.id]);


    const handleNameUpdate = async () => {
        try {
            const response = await userAxios.post('/update-profile', {
                id: userdata.id,
                name: name
            });
            if (response.data.success) {
                console.log('Name updated successfully');
                fetchUserdata(); // Refetch the updated data
            }
        } catch (err) {
            console.error("Error updating name:", err);
        }
    };

    const handleAccountDeletion = async () => {
        const confirmation = window.confirm("Are you sure you want to delete your account? This action cannot be undone.");
        if (!confirmation) return;

        try {
            const response = await userAxios.post('/delete-account', {
                id: userdata.id
            });
            if (response.data.status) {
                console.log('Account deleted successfully');
                handleLogout();
                navigate('/'); // Log out after account deletion
            }
        } catch (err) {
            console.error("Error deleting account:", err);
        }
    };

    const handleLogout = async () => {
        try {
            const response = await userAxios.post('/logout', {
                id: userdata.id,
            });
            if (response.data.status) {
                console.log('Logged out successfully');
                dispatch(logout()); // Clear Redux state
                navigate('/'); // Redirect to login page
            }
        } catch (err) {
            console.error("Error logging out:", err);
        }
    };


    const handleNotificationUpdate = async () => {
        try {
            const response = await userAxios.post('/update-notifications', {
                id: userdata.id,
                pushNotification: pushNotification,
                emailNotification: emailNotification
            });
            if (response.data.success) {
                console.log('Notifications updated successfully');
                fetchUserdata(); // Refetch the updated data if needed
            }
        } catch (err) {
            console.error("Error updating notifications:", err);
        }
    };

    // Handler to switch between sections
    const handleSectionChange = (section: string) => {
        if (section === 'verification' && userData?.verified === 'false') {
            // Navigate to verification page if the user is not verified
            navigate('/auth-verification'); // Replace with your actual verification page route
        } else {
            // Otherwise, simply switch to the selected section
            setActiveSection(section);
        }
    };

    // const handleCardInterest = (interest) => {
    //     setInterestedInCard(interest);
    // };


    const handleCardInterest = async (interest: string) => {
        setInterestedInCard(interest);
        if (interest === 'yes') {
            try {
                const response = await userAxios.post('/card-selection', {
                    userId: userdata.id,  // Assuming you're passing user ID to update interest in the DB

                });

                if (response.data.success) {
                    console.log('Interest in virtual card updated successfully');
                    fetchUserdata();
                } else {
                    console.error('Failed to update interest');
                }
            } catch (error) {
                console.error('Error updating interest in virtual card:', error);
            }
        }
    };

    return (
        <>
            <Header />
            <div className="mx-4 max-w-screen-xl sm:mx-8 xl:mx-auto mt-10">
                <div className="grid grid-cols-8 pt-3 pb-10 sm:grid-cols-10">
                    <div className="relative my-4 w-56 sm:hidden">
                        <input className="peer hidden" type="checkbox" name="select-1" id="select-1" />
                        <label htmlFor="select-1" className="flex w-full cursor-pointer select-none rounded-lg border p-2 px-3 text-sm text-gray-700 ring-orange-600 peer-checked:ring">Teams</label>
                        <svg xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute right-0 top-3 ml-auto mr-5 h-4 text-slate-700 transition peer-checked:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                        <ul className="max-h-0 select-none flex-col overflow-hidden rounded-b-lg shadow-md transition-all duration-300 peer-checked:max-h-56 peer-checked:py-3">
                            <li onClick={() => handleSectionChange('account')} className="cursor-pointer px-3 py-2 text-sm text-slate-600 hover:bg-orange-600 hover:text-white">Profile</li>
                            <li onClick={() => handleSectionChange('notifications')} className="cursor-pointer px-3 py-2 text-sm text-slate-600 hover:bg-orange-600 hover:text-white">Notifications</li>
                            <li onClick={() => handleSectionChange('virtualCard')} className="cursor-pointer px-3 py-2 text-sm text-slate-600 hover:bg-orange-600 hover:text-white">Virtual Card</li>
                            <li onClick={() => handleSectionChange('verification')} className="cursor-pointer px-3 py-2 text-sm text-slate-600 hover:bg-orange-600 hover:text-white">Verification Status</li>
                        </ul>
                    </div>

                    <div className="col-span-2 hidden sm:block">
                        <ul>
                            <li onClick={() => handleSectionChange('account')} className={`mt-5 cursor-pointer border-l-2 px-2 py-2 font-semibold transition ${activeSection === 'account' ? 'border-l-orange-600 text-orange-600' : 'border-transparent hover:border-l-orange-600 hover:text-orange-600'}`}>
                                Profile
                            </li>
                            <li onClick={() => handleSectionChange('notifications')} className={`mt-5 cursor-pointer border-l-2 px-2 py-2 font-semibold transition ${activeSection === 'notifications' ? 'border-l-orange-600 text-orange-600' : 'border-transparent hover:border-l-orange-600 hover:text-orange-600'}`}>
                                Notifications
                            </li>
                            <li onClick={() => handleSectionChange('virtualCard')} className={`mt-5 cursor-pointer border-l-2 px-2 py-2 font-semibold transition ${activeSection === 'virtualCard' ? 'border-l-orange-600 text-orange-600' : 'border-transparent hover:border-l-orange-600 hover:text-orange-600'}`}>
                                Virtual Card
                            </li>
                            <li onClick={() => handleSectionChange('verification')} className={`mt-5 cursor-pointer border-l-2 px-2 py-2 font-semibold transition ${activeSection === 'verification' ? 'border-l-orange-600 text-orange-600' : 'border-transparent hover:border-l-orange-600 hover:text-orange-600'}`}>
                                Verification Status
                            </li>
                        </ul>
                    </div>

                    <div className="col-span-8 overflow-hidden rounded-xl sm:bg-gray-50 sm:px-8 sm:shadow">
                        {activeSection === 'account' && (
                            <div className="mx-4 max-w-screen-xl sm:mx-8 xl:mx-auto">
                                <h1 className="border-b py-6 text-4xl font-semibold">Profile</h1>

                                {/* Profile Image Section */}
                                <div className="py-6 flex items-center">
                                    <img
                                        src={userData?.image || ''}
                                        alt="Profile"
                                        className="h-20 w-20 rounded-full mr-4"
                                    />
                                    <div>
                                        <h2 className="text-xl font-semibold">Profile Image</h2>
                                        <p className="text-sm text-gray-500">Your profile picture</p>
                                    </div>
                                </div>

                                {/* Name Section */}
                                <div className="py-6">
                                    <h2 className="text-xl font-semibold">Name</h2>
                                    <input
                                        type="text"
                                        value={userData?.name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="border p-2 rounded-md w-full"
                                    />
                                    <button onClick={handleNameUpdate} className="mt-4 bg-orange-500 text-white p-2 rounded-md">
                                        Save
                                    </button>
                                </div>


                                {/* Email Address Section */}
                                <div className="py-6">
                                    <h2 className="text-xl font-semibold">Email Address</h2>
                                    <p>Your email address is <strong>{userData?.email || 'example@example.com'}</strong></p>
                                </div>
                                <div className="py-6">
                                    <h2 className="text-xl font-semibold text-red-600">Delete Account</h2>
                                    <p className="text-red-600">Proceed with caution</p>
                                    <p className="text-gray-600">
                                        Make sure you have taken a backup of your account. We will completely wipe your data.
                                    </p>
                                    <button onClick={handleAccountDeletion} className="text-red-600 mt-4">
                                        Continue with deletion
                                    </button>
                                </div>
                                <div className="py-6">
                                    <button onClick={handleLogout} className="bg-red-500 text-white p-2 rounded-md ">
                                        Logout
                                    </button>

                                </div>


                            </div>
                        )}

                        {activeSection === 'notifications' && (
                            <div className="mx-4 max-w-screen-xl sm:mx-8 xl:mx-auto">
                                <h1 className="border-b py-6 text-4xl font-semibold">Notification Settings</h1>

                                {/* Notification Settings Section */}
                                <div className="py-6">
                                    <h2 className="text-xl font-semibold">Push Notifications</h2>
                                    <div className="flex items-center gap-4 mt-2">
                                        <label className="flex items-center">
                                            <input
                                                type="checkbox"
                                                className="toggle-checkbox"
                                                checked={pushNotification}
                                                onChange={() => setPushNotification(!pushNotification)}
                                            />
                                            <span className="ml-2 text-gray-700">Enable Push Notifications</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="py-6">
                                    <h2 className="text-xl font-semibold">Email Notifications</h2>
                                    <div className="flex items-center gap-4 mt-2">
                                        <label className="flex items-center">
                                            <input
                                                type="checkbox"
                                                className="toggle-checkbox"
                                                checked={emailNotification}
                                                onChange={() => setEmailNotification(!emailNotification)}
                                            />
                                            <span className="ml-2 text-gray-700">Enable Email Notifications</span>
                                        </label>
                                    </div>
                                    <button onClick={handleNotificationUpdate} className="mt-4 bg-blue-500 text-white p-2 rounded-md">
                                        Save Notification Settings
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeSection === 'virtualCard' && (
                            <div className="mx-4 max-w-screen-xl sm:mx-8 xl:mx-auto">
                                <h1 className="border-b py-6 text-4xl font-semibold">Virtual Card</h1>
                                <div className="relative m-auto h-48 w-80 rounded-xl bg-gradient-to-r from-gray-500 to-gray-400 text-white shadow-2xl transition-transform sm:h-56 sm:w-96 sm:hover:scale-110">
                                    <div className="absolute top-4 w-full px-8 sm:top-8">
                                        <div className="flex justify-between">
                                            <div>
                                                <p className="font-light">Name</p>
                                                <p className="font-medium tracking-widest">John Doe</p>
                                            </div>
                                        </div>
                                        <div className="pt-1">
                                            <p className="font-light">Card Number</p>
                                            <p className="tracking-more-wider font-medium">4312 567 7890 7864</p>
                                        </div>
                                        <div className="pt-4 pr-6 sm:pt-6">
                                            <div className="flex justify-between">
                                                <div>
                                                    <p className="text-xs font-light">Valid From</p>
                                                    <p className="text-base font-medium tracking-widest">11/15</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-light">Expiry</p>
                                                    <p className="text-base font-medium tracking-widest">03/25</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-light">CVV</p>
                                                    <p className="tracking-more-wider text-sm font-bold">521</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Conditional rendering based on cardOption */}
                                {userData?.cardOption === true ? (
                                    <div className="my-10 space-y-16 text-center">
                                        <h2 className="text-2xl font-semibold">Virtual Card Coming Soon!</h2>
                                        <p className="text-gray-600 mt-2">Stay tuned for updates on our virtual card feature.</p>
                                    </div>
                                ) : (
                                    <div className="my-10 space-y-16">
                                        <div className="text-center mt-8">
                                            <h2 className="text-2xl font-semibold">Are you interested in the Virtual Card?</h2>
                                            <p className="text-gray-600 mt-2">Let us know if you're interested in getting a virtual card.</p>
                                            <div className="flex justify-center gap-4 mt-4">
                                                <button
                                                    onClick={() => handleCardInterest('yes')}
                                                    className="bg-blue-600 text-white py-2 px-4 rounded-md"
                                                >
                                                    Yes, I'm interested
                                                </button>
                                                <button
                                                    onClick={() => handleCardInterest('yes')}
                                                    className="bg-gray-400 text-white py-2 px-4 rounded-md"
                                                >
                                                    No, thanks
                                                </button>
                                            </div>
                                        </div>

                                        {/* Show response based on interest */}
                                        {interestedInCard && (
                                            <div className="mt-6 text-center">
                                                {interestedInCard === 'yes' ? (
                                                    <p className="text-lg text-green-600">Thank you for your interest! We'll reach out to you soon.</p>
                                                ) : (
                                                    <p className="text-lg text-red-600">No problem! You can always apply for the virtual card later.</p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        {activeSection === 'verification' && (
                            <div className="mx-4 max-w-screen-xl sm:mx-8 xl:mx-auto">
                                <h1 className="border-b py-6 text-4xl font-semibold">Verification Status</h1>

                                {userData.verified === 'processing' ? (
                                    <div>
                                        {/* Display the company details */}
                                        <div className="py-6">
                                            <h2 className="text-xl font-semibold">Company Details</h2>
                                            <p>Company Name: <strong>{userData.companyName}</strong></p>
                                            <p>Company Email: <strong>{userData.companyEmail}</strong></p>
                                            {userData.companyDocuments && userData.companyDocuments.length > 0 ? (
                                                <div>
                                                    <h2 className="text-xl font-semibold">Uploaded Documents</h2>
                                                    <div className="mt-4 flex flex-col space-y-2 justify-center items-center">
                                                    {userData.companyDocuments.map((documentUrl, index) => (
                                                        <img
                                                            key={index}
                                                            src={documentUrl}
                                                            alt={`Document ${index + 1}`}
                                                            className="mt-4 rounded shadow w-96 h-40 m-5 mb-5"
                                                        />
                                                    ))}
                                                    </div>
                                                </div>
                                            ) : (
                                                <p>No documents uploaded yet.</p>
                                            )}
                                        </div>

                                        {/* Display verification pending status */}
                                        <div className="py-6">
                                            <h2 className="text-xl font-semibold text-yellow-500">Verification Pending</h2>
                                            <p>Your company details and documents are under review. Please check back later for updates.</p>
                                        </div>
                                    </div>
                                ) : userData.verified === 'true' ? (
                                    <div>
                                        {/* Display the company details */}
                                        <div className="py-6">
                                            <h2 className="text-xl font-semibold">Company Details</h2>
                                            <p>Company Name: <strong>{userData.companyName}</strong></p>
                                            <p>Company Email: <strong>{userData.companyEmail}</strong></p>
                                            {userData.companyDocuments && userData.companyDocuments.length > 0 ? (
                                                <div>
                                                    <h2 className="text-xl font-semibold">Uploaded Documents</h2>
                                                    {userData.companyDocuments.map((documentUrl, index) => (
                                                        <img
                                                            key={index}
                                                            src={documentUrl}
                                                            alt={`Document ${index + 1}`}
                                                            className="mt-4 rounded shadow w-96 h-40"
                                                        />
                                                    ))}
                                                </div>
                                            ) : (
                                                <p>No documents uploaded yet.</p>
                                            )}
                                        </div>

                                        {/* Display verified status */}
                                        <div className="py-6">
                                            <h2 className="text-xl font-semibold text-green-500">Verified</h2>
                                            <p>Your company details have been verified.</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <p className="py-6 text-xl text-red-500">Your company verification has not started.</p>
                                    </div>
                                )}
                            </div>
                        )}


                    </div>
                </div>
            </div>
            <Footer />

        </>
    );
};

export default AccountPage;
