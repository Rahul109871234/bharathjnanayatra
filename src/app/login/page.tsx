import React from 'react';
import AuthIllustration from '../sign-up-login-screen/components/AuthIllustration';
import AuthFormContainer from '../sign-up-login-screen/components/AuthFormContainer';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex bg-background">
      <div className="hidden lg:flex lg:w-[45%] xl:w-[42%] 2xl:w-[40%] flex-shrink-0">
        <AuthIllustration />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-background">
        <AuthFormContainer />
      </div>
    </div>
  );
}
