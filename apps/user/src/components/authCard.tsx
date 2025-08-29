import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Image from 'next/image';
import { ReactNode } from 'react';

type AuthCardProps = {
  form: ReactNode;
};

export const AuthCard = ({ form }: AuthCardProps) => {
  return (
    <>
      <div className="flex justify-center items-center bg-background p-4">
        <Card
          sx={{
            // p: 1,
            width: '100%',
            maxWidth: 850,
            borderRadius: 4,
            boxShadow: 6,
            bgcolor: 'var(--color-card)',
            color: 'var(--color-foreground)',
            border: '1px solid var(--color-border)'
          }}
        >
          <CardContent className="flex flex-col md:flex-row items-center gap-6">
            {/* Left Side: Image */}
            <div className="hidden flex-shrink-0 w-full md:w-auto md:flex justify-center">
              <Image
                src="/login/tutorLogin.jpg"
                alt="logo"
                width={350}
                height={250}
                className="rounded-xl w-full max-w-[280px] h-auto md:max-w-[350px]"
              />
            </div>

            {/* Right Side: Form */}
            <div className=" w-full md:flex-1">{form}</div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};
