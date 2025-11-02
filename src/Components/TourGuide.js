import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ServiceProviderListPage() {
    const [serviceProviders, setServiceProviders] = useState([]);
    const [reviews, setReviews] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [bookingData, setBookingData] = useState({
        name: '',
        contact: '',
        address: '',
    });
    const [rating, setRating] = useState(0);
    const [description, setDescription] = useState('');
    const [reviewerName, setReviewerName] = useState('');
    const [image, setImage] = useState(null);
    const [selectedProvider, setSelectedProvider] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const savedProviders = JSON.parse(localStorage.getItem('serviceProviders')) || [];
        setServiceProviders(savedProviders);

        const savedReviews = JSON.parse(localStorage.getItem('reviews')) || {};
        setReviews(savedReviews);
    }, []);

    const handleBookSite = () => {
        setShowBookingModal(true);
    };

    const handlePayment = (provider) => {
        navigate('/payment', { state: { provider } });
    };

    const handleReviewSubmit = () => {
        const newReview = {
            rating,
            description,
            reviewerName,
            imageUrl: image ? URL.createObjectURL(image) : null,
        };

        const updatedReviews = { ...reviews };

        if (!selectedProvider) {
            console.error('No provider selected for review');
            return;
        }

        if (!updatedReviews[selectedProvider]) {
            updatedReviews[selectedProvider] = [];
        }

        updatedReviews[selectedProvider].push(newReview);

        localStorage.setItem('reviews', JSON.stringify(updatedReviews));
        setReviews(updatedReviews);

        // Clear the form fields after submission
        setRating(0);
        setDescription('');
        setReviewerName('');
        setImage(null);
        setSelectedProvider(null);
    };

    const handleDeleteReview = (provider, reviewIndex) => {
        const updatedReviews = { ...reviews };
        updatedReviews[provider].splice(reviewIndex, 1);
        localStorage.setItem('reviews', JSON.stringify(updatedReviews));
        setReviews(updatedReviews);
    };

    const handleDeleteProvider = (index) => {
        const updatedProviders = [...serviceProviders];
        updatedProviders.splice(index, 1);
        localStorage.setItem('serviceProviders', JSON.stringify(updatedProviders));
        setServiceProviders(updatedProviders);
    };

    const handleBookingSubmit = async (e) => {
        e.preventDefault();

        const newBooking = {
            name: bookingData.name,
            contact: bookingData.contact,
            address: bookingData.address,
        };

        // Validate contact number format
        if (!/^\d{10}$/.test(newBooking.contact)) {
            alert('Please enter a valid 10-digit phone number.');
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/items/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newBooking),
            });

            if (response.ok) {
                const result = await response.json();
                setBookingData({ name: '', contact: '', address: '' });
                setShowBookingModal(false);
                console.log('Booking added successfully:', result.booking);
            } else {
                const errorData = await response.text(); // Read as text in case of HTML error response
                console.error('Error adding booking:', errorData);
                alert('Error adding booking. Please try again.');
            }
        } catch (err) {
            console.error('Network error:', err);
            alert('Network error. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateDescription = (providerName, newDescription) => {
        const updatedProviders = serviceProviders.map((provider) => {
            if (provider.name === providerName) {
                return { ...provider, description: newDescription };
            }
            return provider;
        });
        setServiceProviders(updatedProviders);
        localStorage.setItem('serviceProviders', JSON.stringify(updatedProviders));
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Service Providers</h2>
            <div className="providers-list">
                {serviceProviders.length === 0 ? (
                    <p>No service providers found. Please register a service provider.</p>
                ) : (
                    serviceProviders.map((provider, index) => (
                        <div
                            key={provider.name}
                            className="provider-card p-4 shadow rounded my-4"
                            style={{ backgroundColor: '#f8f9fa' }}
                        >
                            <div className="d-flex">
                                <div style={{ marginRight: '20px' }}>
                                    {provider.imageUrl ? (
                                        <img
                                            src={provider.imageUrl}
                                            alt={provider.name}
                                            className="img-fluid rounded"
                                            style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                                        />
                                    ) : (
                                        <div
                                            className="bg-secondary rounded d-flex align-items-center justify-content-center"
                                            style={{ width: '150px', height: '150px' }}
                                        >
                                            <span className="text-white">No Image</span>
                                        </div>
                                    )}
                                    <p className="mt-2">
                                        <i className="bi bi-geo-alt-fill"></i> {provider.location}
                                    </p>
                                </div>
                                <div className="flex-grow-1">
                                    <h5>{provider.name}</h5>
                                    <p><strong>Email:</strong> {provider.email}</p>
                                    <p><strong>Mobile:</strong> {provider.mobile}</p>
                                    <div className="mt-3">
                                        <button
                                            className="btn btn-primary me-2"
                                            onClick={handleBookSite}
                                        >
                                            Book a Site
                                        </button>
                                        <button
                                            className="btn btn-secondary me-2"
                                            onClick={() => handlePayment(provider)}
                                        >
                                            Make Payment
                                        </button>
                                    </div>
                                    <div className="description-box p-3 shadow rounded mt-3" style={{ backgroundColor: '#fff' }}>
                                        <p>{provider.description || 'No additional description provided.'}</p>
                                        <button
                                            className="btn btn-warning mt-2"
                                            onClick={() => {
                                                setSelectedProvider(provider.name);
                                            }}
                                        >
                                            Write a Review
                                        </button>
                                        <textarea
                                            className="form-control mt-3"
                                            placeholder="Update description"
                                            value={provider.description}
                                            onChange={(e) => handleUpdateDescription(provider.name, e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4">
                                <h6>Reviews</h6>
                                {reviews[provider.name] && reviews[provider.name].length > 0 ? (
                                    reviews[provider.name].map((review, idx) => (
                                        <div key={idx} className="review border-bottom py-2">
                                            <strong>{review.reviewerName}</strong>
                                            <div>
                                                Rating: {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                                            </div>
                                            <p>{review.description}</p>
                                            {review.imageUrl && (
                                                <img
                                                    src={review.imageUrl}
                                                    alt={`${review.reviewerName}'s review`}
                                                    className="img-fluid mb-2 rounded"
                                                    style={{ maxWidth: '100px', height: 'auto' }}
                                                />
                                            )}<br></br>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleDeleteReview(provider.name, idx)}
                                            >
                                                Delete Review
                                            </button>
                                        </div>
                                    ))
                                ) : (
                                    <p>No reviews yet.</p>
                                )}
                            </div>
                            <div className="text-end mt-3">
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDeleteProvider(index)}
                                >
                                    Delete Service Provider
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Review Modal */}
            {selectedProvider && (
                <div className="modal fade show d-block" id="reviewModal" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Write a Review for {selectedProvider}</h5>
                                <button type="button" className="btn-close" onClick={() => setSelectedProvider(null)}></button>
                            </div>
                            <form onSubmit={(e) => { e.preventDefault(); handleReviewSubmit(); }}>
                                <div className="modal-body">
                                    <input
                                        type="text"
                                        className="form-control mb-2"
                                        placeholder="Your Name"
                                        value={reviewerName}
                                        onChange={(e) => setReviewerName(e.target.value)}
                                        required
                                    />
                                    <textarea
                                        className="form-control mb-2"
                                        placeholder="Review Description"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                    />
                                    <div className="mb-2">
                                        <label>Rating</label>
                                        <select
                                            className="form-control"
                                            value={rating}
                                            onChange={(e) => setRating(Number(e.target.value))}
                                            required
                                        >
                                            <option value={0}>Select Rating</option>
                                            <option value={1}>1</option>
                                            <option value={2}>2</option>
                                            <option value={3}>3</option>
                                            <option value={4}>4</option>
                                            <option value={5}>5</option>
                                        </select>
                                    </div>
                                    <div className="mb-2">
                                        <input
                                            type="file"
                                            className="form-control"
                                            onChange={(e) => setImage(e.target.files[0])}
                                        />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="submit" className="btn btn-primary">Submit Review</button>
                                    <button type="button" className="btn btn-secondary" onClick={() => setSelectedProvider(null)}>
                                        Close
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Booking Modal */}
            {showBookingModal && (
                <div className="modal fade show d-block" id="bookingModal" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Book a Site Visit</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowBookingModal(false)}
                                ></button>
                            </div>
                            <form onSubmit={handleBookingSubmit}>
                                <div className="modal-body">
                                    <input
                                        type="text"
                                        className="form-control mb-2"
                                        placeholder="Your Name"
                                        value={bookingData.name}
                                        onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                                        required
                                    />
                                    <input
                                        type="text"
                                        className="form-control mb-2"
                                        placeholder="Your Contact"
                                        value={bookingData.contact}
                                        onChange={(e) => setBookingData({ ...bookingData, contact: e.target.value })}
                                        required
                                    />
                                    <textarea
                                        className="form-control mb-2"
                                        placeholder="Address"
                                        value={bookingData.address}
                                        onChange={(e) => setBookingData({ ...bookingData, address: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="modal-footer">
                                    <button type="submit" className="btn btn-primary" disabled={isLoading}>
                                        {isLoading ? 'Submitting...' : 'Submit'}
                                    </button>
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowBookingModal(false)}>
                                        Close
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
