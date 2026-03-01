"use client"
import { Formik, ErrorMessage, Field, Form } from "formik"
import * as Yup from "yup"

export default function Signup() {

  const validationSchema = Yup.object({
    name: Yup.string().required("This field is required"),
    email: Yup.string().required("This field is required").email("Invalid email"),
    password: Yup.string().required("This field is required")
  })

  const initialValues = {
    name: '',
    email: "",
    password: ""
  }

  const handleSubmit = async (values: any, { resetForm }: any) => {
   const res=await fetch("http://localhost:3001/auth/signup",{
    method:"Post",
    credentials:"include",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(values)
   })
   const data=await res.json()
   if(data.success){
    alert(data.message)
   }
   else{
    alert(data.message)
   }
    resetForm()
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-700 to-pink-800 flex items-center justify-center">

      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <h1 className="text-2xl font-bold text-center mb-6">Signup Form</h1>

        <Formik
          validationSchema={validationSchema}
          initialValues={initialValues}
          onSubmit={handleSubmit}
        >
          <Form className="flex flex-col gap-5">

            <Field
              name="name"
              placeholder="Enter Name"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <ErrorMessage name="name" component="div" className="text-red-500 text-sm" />

            <Field
              name="email"
              placeholder="Enter Email"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />

            <Field
              name="password"
              type="password"
              placeholder="Enter Password"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <ErrorMessage name="password" component="div" className="text-red-500 text-sm" />

            <button
              type="submit"
              className="bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
            >
              Submit
            </button>

          </Form>
        </Formik>

      </div>
    </div>
  )
}