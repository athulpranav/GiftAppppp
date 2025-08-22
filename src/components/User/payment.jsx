import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import './payment.css';

export function Payment() {
    const location = useLocation();
    const amount = location.state || 0;
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePayment = () => {
        setIsProcessing(true);

        // Simulating payment process
        setTimeout(() => {
            setIsProcessing(false);
            alert('Payment Successful!');
            navigate('/'); // Redirect to home page or order summary
        }, 3000);
    };

    return (
        <div className="payment-container">
            <h2>Payment Page</h2>
            <div className="payment-details">
                <h4>Total Amount: ₹{amount}</h4>
                {isProcessing ? (
                    <div className="processing-animation">
                        <div className="spinner"></div>
                        <p>Processing Payment...</p>
                    </div>
                ) : (
                    <Button variant="success" onClick={handlePayment}>
                        Pay Now
                    </Button>
                )}
            </div>
        </div>
    );
}
