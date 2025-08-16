import React, { Suspense } from 'react'
import DashboardPage from './page';
import { BarLoader } from 'react-spinners';

const DashboardLayout= () => {
  return <div className="px-5">
    <div>
        <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-center drop-shadow-lg mb-5">Dashboard</h1>
    </div>

    {/* /Dashboard page*/}

    <Suspense
        fallback={<BarLoader className="mt-4" width={"100%"} color="#00008b" />}
      >
        <DashboardPage />
      </Suspense>
  
  </div>
};

export default DashboardLayout;