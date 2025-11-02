import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function BorewellPayment() {
  const navigate = useNavigate();
  const [isWorkCompleted, setIsWorkCompleted] = useState(false); // Track if work is completed

  const handlePayment = () => {
    if (!isWorkCompleted) {
      alert("The work is not yet completed. Please wait until the work is finished.");
      return;
    }

    if (typeof window.Razorpay === 'undefined') {
      alert('Razorpay SDK is not loaded');
      return;
    }

    const options = {
      key: "rzp_test_fj0W1Ebf3STz4r", // Replace with your Razorpay key ID
      amount: 2000000, // Amount in paise (e.g., 500000 paise = INR 5000)
      currency: "INR",
      name: "Borewell Drilling Services",
      description: "Borewell Drilling Payment",
      image: "https://your-logo-url.com/logo.png", // Optional
      handler: function (response) {
        alert("Payment successful. Payment ID: " + response.razorpay_payment_id);
        // Navigate to a success page after payment
        navigate('/payment-success');
      },
      prefill: {
        name: "John Doe",
        email: "john.doe@example.com",
        contact: "9999999999",
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#2ecc71",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div
      style={{
        backgroundImage: `url('https://media.baumpub.com/files/slides/locale_image/full/0216/53856_en_a26e8_56357_atlas-copco-10-things-about-compressor-pressure.jpg')`, // Replace with borewell-related image URL
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        padding: '40px',
      }}
    >
      <div
        className='text-center p-5 fs-1'
        style={{
          color: '#ffffff',
          fontWeight: '600',
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.6)',
        }}
      >
        Payment for Borewell Drilling Services
      </div>

      <div className='mb-5'>
        <h4>Service Details</h4>
        <ul>
          <li>Depth: Up to 150 feet</li>
          <li>Type: Tube Well Drilling</li>
          <li>Total Cost: ₹2,0000</li>
        </ul>
      </div>

      <div className='d-flex justify-content-center mb-4'>
        <button
          onClick={handlePayment}
          className='btn bg-primary text-white'
          disabled={!isWorkCompleted}
          style={{
            fontSize: '1.2rem',
            padding: '12px 30px',
            borderRadius: '8px',
            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
            cursor: isWorkCompleted ? 'pointer' : 'not-allowed',
            opacity: isWorkCompleted ? 1 : 0.6,
          }}
        >
          Pay Now
        </button>
      </div>

      <div className='text-center'>
        <label
          style={{
            fontSize: '1.2rem',
            color: '#ffffff',
          }}
        >
          Work Completion Status:
        </label>
        <br />
        <button
          onClick={() => setIsWorkCompleted(true)}
          className='btn btn-success mt-2'
          style={{
            fontSize: '1rem',
            padding: '8px 15px',
            borderRadius: '8px',
          }}
        >
          Mark Work as Completed
        </button>
      </div>

      {!isWorkCompleted && (
        <div
          style={{
            marginTop: '20px',
            textAlign: 'center',
            color: '#e74c3c',
            fontWeight: '500',
          }}
        >
          <p>Please mark the work as completed to proceed with the payment.</p>
        </div>
      )}

      <div style={{ marginTop: '50px', color: '#ffffff', fontSize: '1rem' }}>
        <h4>Terms and Conditions</h4>
        <p>
          Payment is non-refundable once processed. Ensure the work is satisfactorily completed before initiating payment.
        </p>
        <h4>Contact Us</h4>
        <p>Email: support@borewelldrilling.com | Phone: +91 9999999999</p>
      </div>
    </div>
  );
}
