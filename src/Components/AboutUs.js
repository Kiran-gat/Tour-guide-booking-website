import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


export default function AboutUs() {
  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        minHeight: '100vh',
      }}
    >
      {/* About Us Section */}
      <div
        style={{
          backgroundImage: 'url("https://via.placeholder.com/1920x600")', // Replace with your image URL
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#fff',
          textAlign: 'center',
          padding: '80px 20px',
        }}
      >
        <div
          className="container"
          style={{
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            padding: '30px',
            borderRadius: '8px',
          }}
        >
          <h1
            style={{
              fontSize: '3rem',
              fontWeight: '700',
              marginBottom: '20px',
            }}
          >
            About Us
          </h1>
          <p
            style={{
              fontSize: '1.2rem',
              lineHeight: '1.6',
              margin: '0 auto',
              maxWidth: '800px',
            }}
          >
            We are a team of dedicated professionals, providing reliable and cost-effective borewell
            services to help meet your water needs. Our mission is to ensure you have a hassle-free
            experience when it comes to borewell drilling, maintenance, and water table analysis.
          </p>
        </div>
      </div>

      {/* Our Mission Section */}
      <div
        style={{
          backgroundColor: '#e0f7fa',
          padding: '50px 20px',
        }}
      >
        <div
          className="container"
          style={{
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            padding: '30px',
            borderRadius: '8px',
            backgroundColor: '#fff',
          }}
        >
          <h2
            className="text-center"
            style={{
              fontSize: '2.5rem',
              fontWeight: '600',
              color: '#00796b',
              marginBottom: '20px',
            }}
          >
            Our Mission
          </h2>
          <p
            style={{
              fontSize: '1.2rem',
              lineHeight: '1.6',
              color: '#004d40',
              textAlign: 'center',
              margin: '0 auto',
              maxWidth: '700px',
            }}
          >
            To provide high-quality borewell services that exceed customer expectations, ensure
            sustainability, and promote trust and transparency in all interactions.
          </p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div
        style={{
          backgroundImage: 'url("https://via.placeholder.com/1920x400")', // Replace with your image URL
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#fff',
          padding: '50px 20px',
        }}
      >
        <div
          className="container"
          style={{
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            padding: '30px',
            borderRadius: '8px',
          }}
        >
          <h2
            className="text-center"
            style={{
              fontSize: '2.5rem',
              fontWeight: '600',
              marginBottom: '20px',
            }}
          >
            Why Choose Us
          </h2>
          <ul style={{ listStyleType: 'none', padding: '0', margin: '0 auto', maxWidth: '700px' }}>
            {[
              'Experienced professionals with proven expertise.',
              'Affordable pricing with no hidden costs.',
              'Quick response and on-time project completion.',
              'State-of-the-art equipment for precision drilling.',
              'Unparalleled customer service and support.',
            ].map((reason, index) => (
              <li
                key={index}
                style={{
                  fontSize: '1.2rem',
                  marginBottom: '10px',
                }}
              >
                {index + 1}. {reason}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Meet the Team Section */}
      <div
        style={{
          backgroundColor: '#f8f9fa',
          padding: '50px 20px',
        }}
      >
        <div
          className="container"
          style={{
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            padding: '30px',
            borderRadius: '8px',
            backgroundColor: '#fff',
          }}
        >
          <h2
            className="text-center"
            style={{
              fontSize: '2.5rem',
              fontWeight: '600',
              color: '#343a40',
              marginBottom: '20px',
            }}
          >
            Meet the Team
          </h2>
          <div className="row ">
            {[
              {
                name: 'KIRAN M M',
                role: 'STUDENT AT GLOBAL ACADEMY OF TECHNOLOGY',
                image: 'https://th.bing.com/th/id/OIP.Wv3CAT_09LzqjL7j_0SpawHaLb?pid=ImgDet&w=200&h=309&c=7&dpr=2',
              },
              {
                name: 'HRUTHIK K S',
                role: 'STUDENT AT GLOBAL ACADEMY OF TECHNOLOGY',
                image: 'https://tse2.mm.bing.net/th?id=OIP.brlVO-PNaOm9B7PZ7T1EdgHaHa&pid=Api&P=0&h=180',
              },
              
            ].map((member, index) => (
              <div className="col-md-6 text-center" key={index}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="rounded-circle"
                  style={{
                    width: '150px',
                    height: '150px',
                    objectFit: 'cover',
                    marginBottom: '20px',
                    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
                  }}
                />
                <h5
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: '600',
                    color: '#343a40',
                  }}
                >
                  {member.name}
                </h5>
                <p style={{ fontSize: '1rem', color: '#6c757d' }}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Us Section */}
      <div
        style={{
          backgroundColor: '#00796b',
          color: '#fff',
          textAlign: 'center',
          padding: '50px 20px',
        }}
      >
        <div className="container">
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '600',
              marginBottom: '20px',
            }}
          >
            Contact Us
          </h2>
          <p
            style={{
              fontSize: '1.2rem',
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: '1.6',
            }}
          >
            Need assistance? Reach out to us via email at{' '}
            <strong>support@borewellservices.com</strong> or call us at{' '}
            <strong>+91-9876543210</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
