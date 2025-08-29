'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Eye, EyeOff, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

// ------------------
// Zod Schema
// ------------------
const registerSchema = z
  .object({
    name: z.string().min(1, 'Full name is required'),
    email: z.string().email('Enter a valid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password')
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
  });

type RegisterFormInputs = z.infer<typeof registerSchema>;

export default function Register() {
  const {
    handleSubmit,
    control,
    formState: { errors }
  } = useForm<RegisterFormInputs>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const onSubmit = (data: RegisterFormInputs) => {
    console.log('Form Data:', data);
    // TODO: integrate API call
  };

  return (
    <div className="flex  justify-center items-center h-screen bg-background">
      <Card
        sx={{
          p: 2,
          width: 850,
          borderRadius: 4,
          boxShadow: 6,
          bgcolor: 'var(--color-card)',
          color: 'var(--color-foreground)',
          border: '1px solid var(--color-border)'
        }}
      >
        <CardContent className="flex flex-row items-center gap-6">
          {/* Left Side: Image */}
          <div className="flex-shrink-0">
            <Image
              src="/login/tutorLogin.jpg"
              alt="logo"
              width={350}
              height={250}
              className="rounded-xl"
            />
          </div>

          {/* Right Side: Form */}
          <div className="flex-1">
            <div className="flex justify-center items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">
                TutorConnect
              </span>
            </div>

            <Typography
              variant="h5"
              align="center"
              sx={{ mb: 3, fontWeight: 600, color: 'var(--color-primary)' }}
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
                              onClick={() => setShowConfirm(!showConfirm)}
                              edge="end"
                            >
                              {showConfirm ? (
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
        </CardContent>
      </Card>
    </div>
  );
}
