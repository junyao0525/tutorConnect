'use client';

import { AuthCard } from '@/components/authCard';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Eye, EyeOff, GraduationCap } from 'lucide-react';

// ------------------
// Zod Schema
// ------------------
const Schema = z
  .object({
    name: z.string().min(1, 'Full name is required'),
    email: z.email('Enter a valid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password')
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
  });

type FormInputsType = z.infer<typeof Schema>;

export default function Register() {
  const {
    handleSubmit,
    control,
    formState: { errors }
  } = useForm<FormInputsType>({
    resolver: zodResolver(Schema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const onSubmit = (data: FormInputsType) => {
    console.log('Register Form Data:', data);
    // TODO: integrate API call
  };

  // ------------------
  // Form JSX
  // ------------------
  const form = (
    <div className="w-full md:flex-1">
      <div className="hidden md:flex justify-center items-center space-x-2 mb-4">
        <GraduationCap className="h-8 w-8 text-blue-600" />
        <span className="text-2xl font-bold text-gray-900">TutorConnect</span>
      </div>

      <Typography
        variant="h5"
        align="center"
        sx={{
          mb: 3,
          fontWeight: 600,
          color: 'var(--color-primary)',
          fontSize: { xs: '1.25rem', md: '1.5rem' }
        }}
      >
        Create Your Account
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 gap-2"
      >
        {/* Full Name */}
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Full Name"
              error={!!errors.name}
              helperText={errors.name?.message || ' '}
            />
          )}
        />

        {/* Email */}
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Email"
              error={!!errors.email}
              helperText={errors.email?.message || ' '}
            />
          )}
        />

        {/* Password */}
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              type={showPassword ? 'text' : 'password'}
              label="Password"
              error={!!errors.password}
              helperText={errors.password?.message || ' '}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </IconButton>
                    </InputAdornment>
                  )
                }
              }}
            />
          )}
        />

        {/* Confirm Password */}
        <Controller
          name="confirmPassword"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              type={showConfirm ? 'text' : 'password'}
              label="Confirm Password"
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message || ' '}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </IconButton>
                    </InputAdornment>
                  )
                }
              }}
            />
          )}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className="bg-blue-600 hover:bg-blue-700"
          sx={{
            mt: 2,
            py: 1.5,
            textTransform: 'none',
            borderRadius: 2
          }}
        >
          Register
        </Button>
      </Box>
    </div>
  );

  return <AuthCard form={form} />;
}
