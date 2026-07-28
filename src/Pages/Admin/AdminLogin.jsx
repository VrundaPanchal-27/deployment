import { Formik, Form, Field, ErrorMessage } from "formik";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";

const LoginSchema = Yup.object({
  email: Yup.string()
    .required("Email is required")
    .min(3, "Minimum 3 characters"),

  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

function AdminLogin() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Admin Login</h1>
          <p className="text-slate-500 mt-2">
            Sign in to access the admin panel
          </p>
        </div>

        <Formik
          initialValues={{
            email: "",
            password: "",
          }}
          validationSchema={LoginSchema}
          onSubmit={(values) => {
            if (
              values.email === "vrundapanchal2705@gmail.com" &&
              values.password === "123456"
            ) {
              localStorage.setItem("isAdmin", true);
              navigate("/admin-dashbord");
            } else {
              toast.error("You are not authorized");
            }
            console.log(values);
          }}
        >
          <Form className="space-y-5">
            {/* Username / Email */}
            <div>
              <label className="block mb-2 text-sm font-medium text-slate-700">
                Email
              </label>

              <Field
                type="text"
                name="email"
                placeholder="Enter email or email"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
              />

              <ErrorMessage
                name="email"
                component="p"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-sm font-medium text-slate-700">
                Password
              </label>

              <Field
                type="password"
                name="password"
                placeholder="Enter password"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
              />

              <ErrorMessage
                name="password"
                component="p"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              Login
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
}

export default AdminLogin;
