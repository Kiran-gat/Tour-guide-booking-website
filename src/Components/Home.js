import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


export default function Home() {
    const username = localStorage.getItem("username");

    return (
        <div
            style={{
                backgroundImage: `url('https://th.bing.com/th/id/R.ca4fbed9ce339c072523e95d84a2631e?rik=k3RWzcX3rjC97Q&riu=http%3a%2f%2fskylakeboreholes.co.zw%2fwp-content%2fuploads%2f2020%2f11%2fWhatsApp-Image-2020-10-29-at-13.09.48.jpeg&ehk=WWmaOE1lohbDMsj5nMMiGubFGBz12lvyn7N26wV9Fp4%3d&risl=&pid=ImgRaw&r=0')`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                minHeight: '100vh',
            }}
        >
            {/* Hero Section */}
            <div
                className="text-center text-light py-5"
                style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    minHeight: '50vh',
                    paddingTop: '5rem',
                }}
            >
                <h1
                    className="display-4"
                    style={{
                        fontSize: '3rem',
                        fontWeight: 'bold',
                        marginBottom: '20px',
                    }}
                >
                    Welcome, {username || 'Guest'}!
                </h1>
                <p
                    className="fs-4"
                    style={{
                        fontSize: '1.5rem',
                        fontWeight: '500',
                    }}
                >
                    Your One-Stop Solution for Reliable Borewell Services.
                </p>
            </div>

            {/* Features Section */}
            <div
                className="container my-5"
                style={{ maxWidth: '1200px', margin: '0 auto' }}
            >
                <h2
                    className="text-center mb-4"
                    style={{ fontSize: '2.5rem', fontWeight: 'bold' }}
                >
                    Why Choose Us?
                </h2>
                <p className="text-center" style={{ color: 'blue', fontSize: '1.2rem' }}>
                    We offer professional, affordable, and quick borewell services tailored to your needs.
                </p>
                <div className="row">
                    <div className="col-md-4 text-center">
                        <i
                            className="bi bi-person-check-fill fs-1 text-primary"
                            style={{ fontSize: '3rem' }}
                        ></i>
                        <h5
                            className="mt-3"
                            style={{ fontSize: '1.5rem', fontWeight: 'bold' }}
                        >
                            Expert Service Providers
                        </h5>
                        <p style={{ fontSize: '1rem', color: 'white' }}>
                            We connect you with experienced and reliable borewell service providers.
                        </p>
                    </div>
                    <div className="col-md-4 text-center">
                        <i
                            className="bi bi-speedometer2 fs-1 text-success"
                            style={{ fontSize: '3rem' }}
                        ></i>
                        <h5
                            className="mt-3"
                            style={{ fontSize: '1.5rem', fontWeight: 'bold' }}
                        >
                            Quick and Easy Booking
                        </h5>
                        <p style={{ fontSize: '1rem', color: 'white' }}>Schedule your site visit with just a few clicks.</p>
                    </div>
                    <div className="col-md-4 text-center">
                        <i
                            className="bi bi-currency-exchange fs-1 text-warning"
                            style={{ fontSize: '3rem' }}
                        ></i>
                        <h5
                            className="mt-3"
                            style={{ fontSize: '1.5rem', fontWeight: 'bold' }}
                        >
                            Affordable Pricing
                        </h5>
                        <p style={{ fontSize: '1rem', color: 'white' }}>
                            We offer competitive rates without compromising quality.
                        </p>
                    </div>
                </div>
            </div>

            {/* Services Section */}
            <div
                className="container my-5"
                style={{ maxWidth: '1200px', margin: '0 auto' }}
            >
                <h2
                    className="text-center mb-4"
                    style={{ fontSize: '2.5rem', fontWeight: 'bold' }}
                >
                    Our Services
                </h2>
                <div className="row">
                    <div className="col-md-4 ">
                        <div
                            className="card shadow-sm"
                            style={{
                                borderRadius: '10px',
                                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                                height: '100%',
                                marginBottom: '30px',
                            }}
                        >
                            <img
                                src="https://img.freepik.com/premium-photo/drilling-rig-drilling-deep-wells-bowels-earth-industry-construction-mineral-exploration-oil-gas-other-resources_331695-3262.jpg"
                                className="card-img-top p-3"
                                alt="Service 1"
                                style={{
                                    borderRadius: '50%',
                                    height: '300px',
                                    objectFit: 'cover',
                                    margin: '0 auto',
                                }}
                            />
                            <div className="card-body">
                                <h5 className="card-title text-center">Borewell Drilling</h5>
                                <p className="card-text text-center">
                                    Reliable drilling services tailored to your location and needs.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div
                            className="card shadow-sm"
                            style={{
                                borderRadius: '10px',
                                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                                height: '100%',
                                marginBottom: '30px',
                            }}
                        >
                            <img
                                src="https://th.bing.com/th/id/OIP.otkeIoZJhX2dVPBQUgyBXwHaJ8?pid=ImgDet&w=474&h=636&rs=1"
                                className="card-img-top p-3"
                                alt="Service 2"
                                style={{
                                    borderRadius: '50%',
                                    height: '300px',
                                    objectFit: 'cover',
                                    margin: '0 auto',
                                }}
                            />
                            <div className="card-body">
                                <h5 className="card-title text-center">Geophysical Surveying</h5>
                               
                                <p className="card-text">
                                    Conducting geophysical surveys to determine the best location for drilling a borewell.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div
                            className="card shadow-sm"
                            style={{
                                borderRadius: '10px',
                                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                                height: '100%',
                                marginBottom: '30px',
                            }}
                        >
                            <img
                                src="https://img.halooglasi.com/slike/oglasi/Thumbs/201209/l/servis-za-bunarske-pumpe-i-elektro-motore-5425636115462-71793718902.jpg"
                                className="card-img-top p-3"
                                alt="Service 3"
                                style={{
                                    borderRadius: '50%',
                                    height: '300px',
                                    objectFit: 'cover',
                                    margin: '0 auto',
                                }}
                            />
                            <div className="card-body">
                                <h5 className="card-title text-center">Borewell Installation</h5>
                                <p className="card-text text-center">
                                    Installing submersible or centrifugal pumps to lift water from the borewell.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials Section */}
            <div
                className="container my-5"
                style={{ maxWidth: '1200px', margin: '0 auto' }}
            >
                <h2
                    className="text-center mb-4"
                    style={{ fontSize: '2.5rem', fontWeight: 'bold' }}
                >
                    What Our Customers Say
                </h2>
                <div className="row">
                    <div className="col-md-6">
                        <blockquote
                            className="blockquote bg-light p-4 rounded shadow-sm"
                            style={{
                                borderRadius: '8px',
                                boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
                            }}
                        >
                            <p>
                                "Excellent service and very professional. The process was smooth and
                                hassle-free!"
                            </p>
                            <footer className="blockquote-footer">Farmers</footer>
                        </blockquote>
                    </div>
                    <div className="col-md-6">
                        <blockquote
                            className="blockquote bg-light p-4 rounded shadow-sm"
                            style={{
                                borderRadius: '8px',
                                boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
                            }}
                        >
                            <p>
                                "Highly recommend their services. The team was knowledgeable and friendly."
                            </p>
                            <footer className="blockquote-footer">Local Businessman</footer>
                        </blockquote>
                    </div>
                </div>
            </div>

            {/* How It Works Section */}
            <div
                className="container my-5"
                style={{ maxWidth: '1200px', margin: '0 auto' }}
            >
                <h2
                    className="text-center mb-4"
                    style={{ fontSize: '2.5rem', fontWeight: 'bold' }}
                >
                    How It Works
                </h2>
                <div className="row text-center">
                    <div className="col-md-4">
                        <i
                            className="bi bi-search fs-1 text-info"
                            style={{ fontSize: '3rem' }}
                        ></i>
                        <h5
                            className="mt-3 text-light"
                            style={{ fontSize: '1.5rem', fontWeight: 'bold' }}
                        >
                            Search
                        </h5>
                        <p style={{ fontSize: '1rem', color: 'white' }}>Find the best service providers in your area.</p>
                    </div>
                    <div className="col-md-4">
                        <i
                            className="bi bi-calendar-check fs-1 text-primary"
                            style={{ fontSize: '3rem' }}
                        ></i>
                        <h5
                            className="mt-3 text-light"
                            style={{ fontSize: '1.5rem', fontWeight: 'bold' }}
                        >
                            Book
                        </h5>
                        <p style={{ fontSize: '1rem', color: 'white' }}>Schedule a site visit with just a few clicks.</p>
                    </div>
                    <div className="col-md-4">
                        <i
                            className="bi bi-check-circle fs-1 text-success"
                            style={{ fontSize: '3rem' }}
                        ></i>
                        <h5
                            className="mt-3 text-light"
                            style={{ fontSize: '1.5rem', fontWeight: 'bold' }}
                        >
                            Confirm
                        </h5>
                        <p style={{ fontSize: '1rem', color: 'white' }}>Confirm the details and get started with the service.</p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-dark text-white py-4">
                <div className="container text-center">
                    <p>&copy; 2025 Borewell Services. All rights reserved.</p>
                    <p>
                        <a href="#" className="text-white mx-3">Privacy Policy</a> |{' '}
                        <a href="#" className="text-white mx-3">Terms of Service</a>
                    </p>
                </div>
            </footer>
        </div>
    );
}
