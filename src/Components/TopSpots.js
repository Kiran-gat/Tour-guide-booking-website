import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ServiceProviderPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        location: '',
        serviceDetails: '',
        image: null,
    });
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
    };

    const validateForm = () => {
        const { name, email, mobile, location, serviceDetails } = formData;

        if (!name || !email || !mobile || !location || !serviceDetails) {
            setErrorMessage('All fields are required.');
            return false;
        }

        // Mobile validation: Assuming a 10-digit number is required
        const phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(mobile)) {
            setErrorMessage('Please enter a valid 10-digit mobile number.');
            return false;
        }

        // Email validation
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailPattern.test(email)) {
            setErrorMessage('Please enter a valid email address.');
            return false;
        }

        return true;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            const savedProviders = JSON.parse(localStorage.getItem('serviceProviders')) || [];
            const newProvider = {
                ...formData,
                imageUrl: formData.image ? URL.createObjectURL(formData.image) : null,
            };
            localStorage.setItem('serviceProviders', JSON.stringify([...savedProviders, newProvider]));

            setSuccessMessage('Service added successfully!');
            setErrorMessage('');
            setFormData({
                name: '',
                email: '',
                mobile: '',
                location: '',
                serviceDetails: '',
                image: null,
            });

            setTimeout(() => {
                navigate('/service-providers');
            }, 2000);
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            setErrorMessage('An error occurred while adding the service. Please try again.');
        }
    };

    return (
        <div
            style={{
                backgroundImage: 'url("https://5.imimg.com/data5/VC/PL/MY-3784952/12-inch-water-well-drilling-rigs-500x500.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '20px',
                }}
            >
                <div
                    style={{
                        maxWidth: '600px',
                        width: '100%',
                        padding: '20px',
                        backgroundColor: 'rgba(144, 238, 144, 0.9)',
                        borderRadius: '8px',
                        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                    }}
                >
                    <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Service Provider Registration</h2>
                    <form onSubmit={handleSubmit}>
                        {['name', 'email', 'mobile', 'location'].map((field) => (
                            <div key={field} style={{ marginBottom: '20px' }}>
                                <label
                                    htmlFor={field}
                                    style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}
                                >
                                    {field.charAt(0).toUpperCase() + field.slice(1)}
                                </label>
                                <input
                                    type={field === 'email' ? 'email' : 'text'}
                                    id={field}
                                    name={field}
                                    value={formData[field]}
                                    onChange={handleChange}
                                    placeholder={`Enter your ${field}`}
                                    style={{
                                        width: '100%',
                                        padding: '8px',
                                        borderRadius: '4px',
                                        border: '1px solid #ccc',
                                    }}
                                    required
                                />
                            </div>
                        ))}
                        <div style={{ marginBottom: '20px' }}>
                            <label
                                htmlFor="serviceDetails"
                                style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}
                            >
                                Service Details
                            </label>
                            <textarea
                                id="serviceDetails"
                                name="serviceDetails"
                                value={formData.serviceDetails}
                                onChange={handleChange}
                                placeholder="Describe your services"
                                rows="3"
                                style={{
                                    width: '100%',
                                    padding: '8px',
                                    borderRadius: '4px',
                                    border: '1px solid #ccc',
                                }}
                                required
                            ></textarea>
                        </div>
                        <div style={{ marginBottom: '20px' }}>
                            <label
                                htmlFor="image"
                                style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}
                            >
                                Upload Image
                            </label>
                            <input
                                type="file"
                                id="image"
                                name="image"
                                accept="image/*"
                                onChange={handleFileChange}
                                style={{
                                    width: '100%',
                                    padding: '8px',
                                    borderRadius: '4px',
                                    border: '1px solid #ccc',
                                }}
                            />
                        </div>
                        <button
                            type="submit"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: 'none',
                                backgroundColor: '#007bff',
                                color: '#fff',
                                fontWeight: 'bold',
                            }}
                        >
                            Add Service
                        </button>
                    </form>

                    {successMessage && (
                        <div
                            style={{
                                marginTop: '20px',
                                padding: '10px',
                                borderRadius: '4px',
                                backgroundColor: '#d4edda',
                                color: '#155724',
                                textAlign: 'center',
                                fontWeight: 'bold',
                            }}
                        >
                            {successMessage}
                        </div>
                    )}
                    {errorMessage && (
                        <div
                            style={{
                                marginTop: '20px',
                                padding: '10px',
                                borderRadius: '4px',
                                backgroundColor: '#f8d7da',
                                color: '#721c24',
                                textAlign: 'center',
                                fontWeight: 'bold',
                            }}
                        >
                            {errorMessage}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
