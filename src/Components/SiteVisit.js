import React from 'react';

import 'bootstrap/dist/css/bootstrap.min.css';

export default function AboutUs() {
    return (
        <div className="container mt-5">
            <div className="row align-items-center">
                {/* Left Section: Image */}
                <div className="col-md-6">
                    <img
                        src="https://via.placeholder.com/500" // Replace with your image URL
                        alt="About Us"
                        className="img-fluid rounded shadow"
                    />
                </div>

                {/* Right Section: Text */}
                <div className="col-md-6">
                    <h1 className="mb-4 text-primary">About Us</h1>
                    <p className="lead">
                        Welcome to <strong>BorewellConnect</strong>, your trusted platform for seamless borewell
                        booking and water solutions. We are dedicated to connecting customers with verified service
                        providers to ensure quality, transparency, and hassle-free experiences.
                    </p>

                    <h5 className="mt-4 text-secondary">Our Mission</h5>
                    <p>
                        Our mission is to simplify the process of finding and booking borewell services while
                        promoting sustainability and reliable water solutions for everyone.
                    </p>

                    <h5 className="mt-4 text-secondary">Why Choose Us?</h5>
                    <ul>
                        <li>Verified and trusted service providers.</li>
                        <li>Transparent pricing with no hidden costs.</li>
                        <li>Comprehensive reviews and rating system.</li>
                        <li>Commitment to quality and sustainability.</li>
                    </ul>

                    <h5 className="mt-4 text-secondary">Join Us Today!</h5>
                    <p>
                        Whether you're a customer looking for reliable services or a professional seeking to grow your
                        business, BorewellConnect is here to support you. Let us help you build a future with
                        sustainable water solutions.
                    </p>
                </div>
            </div>
        </div>
    );
}
