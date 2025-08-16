import { getUserAccounts } from '@/actions/dashboard';
import React from 'react';
import AddTransactionForm from '../_components/transaction-form';
import { defaultCategories } from '@/data/categories';
import { getTransaction } from '@/actions/transaction';

const AddTransactionPage = async ({searchParams}) => {
  const accounts = await getUserAccounts();

const editId= searchParams?.edit;
console.log(editId);
 let initialData = null;
 if(editId){
  const transaction=await getTransaction(editId);
  initialData = transaction;
 }

  return (
    <div className="max-w-3xl mx-auto px-5 mt-10">
      <h1
        className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 mb-8 text-center drop-shadow-lg"
      >{editId? "Edit":"Add"} Transaction
       
      </h1>
      <div className="flex justify-center">
        <div className="w-full max-w-lg">
          <AddTransactionForm accounts={accounts} categories={defaultCategories} 
          editMode={!editId}/>
          initialData = {initialData}
        </div>
      </div>
    </div>
  );
};

export default AddTransactionPage;


