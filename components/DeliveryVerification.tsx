'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, CheckCircle, XCircle, RefreshCw } from 'lucide-react';

export default function DeliveryVerification() {
  const { user, hasRole } = useAuth();
  const [orderId, setOrderId] = useState('');
  const [otp, setOtp] = useState('');
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);

  const isDeliveryPartner = hasRole(['delivery_partner']);
  const isUser = hasRole(['user']);
  const isAdmin = hasRole(['admin']);

  const generateOtp = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setVerificationStatus('idle');
  };

  const verifyOtp = () => {
    if (otp === generatedOtp) {
      setVerificationStatus('success');
      setTimeout(() => {
        setVerificationStatus('idle');
        setOtp('');
        setOrderId('');
        setGeneratedOtp(null);
      }, 3000);
    } else {
      setVerificationStatus('error');
      setTimeout(() => {
        setVerificationStatus('idle');
      }, 2000);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">OTP Delivery Verification</h2>
          <p className="text-gray-500 mt-1">Secure delivery verification system</p>
        </div>
        <Shield className="h-8 w-8 text-gray-400" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {(isUser || isAdmin) && (
          <Card>
            <CardHeader>
              <CardTitle>Generate OTP (Customer)</CardTitle>
              <CardDescription>
                Generate a one-time password for delivery verification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="order-id-generate" className="text-sm font-medium">
                  Order ID
                </label>
                <Input
                  id="order-id-generate"
                  placeholder="Enter order ID"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  aria-label="Order ID for OTP generation"
                />
              </div>

              <Button
                onClick={generateOtp}
                disabled={!orderId}
                className="w-full"
              >
                <RefreshCw className="h-4 w-4 mr-2" aria-hidden="true" />
                Generate OTP
              </Button>

              {generatedOtp && (
                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-5 w-5 text-green-600" aria-hidden="true" />
                    <h3 className="font-semibold text-green-900">Your OTP</h3>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-green-600 tracking-wider my-4">
                      {generatedOtp}
                    </p>
                    <p className="text-sm text-green-700">
                      Share this OTP with the delivery partner to verify delivery
                    </p>
                  </div>
                </div>
              )}

              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 text-sm mb-2">Instructions for Customers</h3>
                <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
                  <li>Generate OTP when your order is out for delivery</li>
                  <li>Keep the OTP ready when delivery partner arrives</li>
                  <li>Share the OTP only after verifying your order</li>
                  <li>Do not share OTP with anyone else</li>
                  <li>OTP is valid for single use only</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        )}

        {(isDeliveryPartner || isAdmin) && (
          <Card>
            <CardHeader>
              <CardTitle>Verify OTP (Delivery Partner)</CardTitle>
              <CardDescription>
                Enter customer OTP to complete delivery
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="order-id-verify" className="text-sm font-medium">
                  Order ID
                </label>
                <Input
                  id="order-id-verify"
                  placeholder="Enter order ID"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  aria-label="Order ID for OTP verification"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="otp-input" className="text-sm font-medium">
                  Customer OTP
                </label>
                <Input
                  id="otp-input"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  maxLength={6}
                  aria-label="OTP for verification"
                />
              </div>

              <Button
                onClick={verifyOtp}
                disabled={!orderId || otp.length !== 6}
                className="w-full"
              >
                <CheckCircle className="h-4 w-4 mr-2" aria-hidden="true" />
                Verify & Complete Delivery
              </Button>

              {verificationStatus === 'success' && (
                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-green-900">Verification Successful!</h3>
                      <p className="text-sm text-green-700 mt-1">
                        Delivery has been marked as completed
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {verificationStatus === 'error' && (
                <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-red-600" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-red-900">Verification Failed</h3>
                      <p className="text-sm text-red-700 mt-1">
                        Invalid OTP. Please check and try again
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-4 bg-orange-50 rounded-lg">
                <h3 className="font-semibold text-orange-900 text-sm mb-2">Instructions for Delivery Partners</h3>
                <ol className="text-sm text-orange-700 space-y-1 list-decimal list-inside">
                  <li>Arrive at the delivery location</li>
                  <li>Show the order to the customer</li>
                  <li>Ask customer to verify the order</li>
                  <li>Request the OTP from customer</li>
                  <li>Enter OTP to complete delivery</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>How OTP Verification Works</CardTitle>
          <CardDescription>
            Secure delivery process for both customers and delivery partners
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="font-semibold text-blue-900 mb-2">Customer Generates OTP</h3>
              <p className="text-sm text-blue-700">
                When order is out for delivery, customer generates a unique 6-digit OTP in the app
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="font-semibold text-green-900 mb-2">Delivery Partner Arrives</h3>
              <p className="text-sm text-green-700">
                Delivery partner reaches the location and shows the order to the customer for verification
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="font-semibold text-purple-900 mb-2">OTP Verification</h3>
              <p className="text-sm text-purple-700">
                Customer shares OTP, delivery partner enters it to complete delivery and receive payment
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {isAdmin && (
        <Card>
          <CardHeader>
            <CardTitle>Verification Statistics</CardTitle>
            <CardDescription>Overview of OTP verification metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Total Verifications</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">1,234</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Successful</p>
                <p className="text-2xl font-bold text-green-600 mt-1">1,198</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Failed</p>
                <p className="text-2xl font-bold text-red-600 mt-1">36</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Success Rate</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">97.1%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
