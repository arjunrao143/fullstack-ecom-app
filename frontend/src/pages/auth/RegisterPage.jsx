import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../../hooks/useAuth';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { AlertCircle, Check } from 'lucide-react';

// Validation Schema
const registerSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters').regex(/^[a-zA-Z\s]+$/, 'First name can only contain letters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters').regex(/^[a-zA-Z\s]+$/, 'Last name can only contain letters').optional().or(z.literal('')),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits').optional().or(z.literal('')),
  password: z.string().min(6, 'Password must be at least 6 characters')
    .regex(/(?=.*[A-Z])/, 'Password must contain at least one uppercase letter')
    .regex(/(?=.*\d)/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export const RegisterPage = () => {
  const { register: registerUser, isRegistering } = useAuth();
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },
  });

  const password = watch('password');
  const confirmPassword = watch('confirmPassword');

  const onSubmit = (data) => {
    // eslint-disable-next-line no-unused-vars
    const { confirmPassword, ...registerData } = data;
    registerUser(registerData);
  };

  // Password strength indicator
  const getPasswordStrength = () => {
    if (!password) return { strength: 0, label: '' };
    
    let strength = 0;
    if (password.length >= 6) strength++;
    if (/(?=.*[A-Z])/.test(password)) strength++;
    if (/(?=.*\d)/.test(password)) strength++;
    if (/(?=.*[!@#$%^&*])/.test(password)) strength++;
    if (password.length >= 10) strength++;
    
    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    return { strength, label: labels[strength] };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-primary-50 to-gray-50 py-12 px-4 animate-fade-in">
      <div className="max-w-md w-full bg-white rounded-xl shadow-2xl p-8 animate-scale-in">
        <h2 className="text-3xl font-bold text-center mb-2">Create Account</h2>
        <p className="text-gray-600 text-center mb-8">Join ShopHub today!</p>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* First Name */}
          <div>
            <Input
              label="First Name"
              {...register('firstName')}
              className={errors.firstName ? 'input-error' : ''}
              placeholder="Enter your first name"
            />
            {errors.firstName && (
              <div className="flex items-center mt-1 text-red-600 text-sm animate-slide-up">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.firstName.message}
              </div>
            )}
          </div>

          {/* Last Name */}
          <div>
            <Input
              label="Last Name (Optional)"
              {...register('lastName')}
              className={errors.lastName ? 'input-error' : ''}
              placeholder="Enter your last name"
            />
            {errors.lastName && (
              <div className="flex items-center mt-1 text-red-600 text-sm animate-slide-up">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.lastName.message}
              </div>
            )}
          </div>

          {/* Phone */}
          <div>
            <Input
              label="Phone Number (Optional)"
              type="tel"
              {...register('phone')}
              className={errors.phone ? 'input-error' : ''}
              placeholder="+91 98765 43210"
            />
            {errors.phone && (
              <div className="flex items-center mt-1 text-red-600 text-sm animate-slide-up">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.phone.message}
              </div>
            )}
          </div>

          {/* Email */}
          <div>
            <Input
              label="Email Address"
              type="email"
              {...register('email')}
              className={errors.email ? 'input-error' : ''}
              placeholder="you@example.com"
            />
            {errors.email && (
              <div className="flex items-center mt-1 text-red-600 text-sm animate-slide-up">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.email.message}
              </div>
            )}
          </div>

          {/* Password */}
          <div>
            <Input
              label="Password"
              type="password"
              {...register('password')}
              className={errors.password ? 'input-error' : ''}
              placeholder="Create a strong password"
            />
            {errors.password && (
              <div className="flex items-center mt-1 text-red-600 text-sm animate-slide-up">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.password.message}
              </div>
            )}
            {/* Password Strength Indicator */}
            {password && !errors.password && (
              <div className="mt-2">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-600">Password Strength:</span>
                  <span className={`font-semibold ${
                    passwordStrength.strength <= 2 ? 'text-red-600' : 
                    passwordStrength.strength === 3 ? 'text-yellow-600' : 
                    'text-green-600'
                  }`}>
                    {passwordStrength.label}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      passwordStrength.strength <= 2 ? 'bg-red-500' : 
                      passwordStrength.strength === 3 ? 'bg-yellow-500' : 
                      'bg-green-500'
                    }`}
                    style={{ width: `${(passwordStrength.strength / 5) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <Input
              label="Confirm Password"
              type="password"
              {...register('confirmPassword')}
              className={errors.confirmPassword ? 'input-error' : ''}
              placeholder="Re-enter your password"
            />
            {errors.confirmPassword && (
              <div className="flex items-center mt-1 text-red-600 text-sm animate-slide-up">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.confirmPassword.message}
              </div>
            )}
            {!errors.confirmPassword && confirmPassword && password === confirmPassword && (
              <div className="flex items-center mt-1 text-green-600 text-sm animate-slide-up">
                <Check className="w-4 h-4 mr-1" />
                Passwords match
              </div>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full mt-6" 
            disabled={isRegistering}
          >
            {isRegistering ? 'Creating Account...' : 'Create Account'}
          </Button>
        </form>
        
        <p className="mt-6 text-center text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 hover:underline font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};
