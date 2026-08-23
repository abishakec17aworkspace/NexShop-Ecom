import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="max-w-xl mx-auto px-4 py-32 text-center">
    <h1 className="font-script text-7xl text-gold-400 mb-4">404</h1>
    <p className="text-slate-400 mb-8">
      Oops, the page you're looking for doesn't exist.
    </p>
    <Link to="/" className="btn-primary inline-flex">
      Back to Home
    </Link>
  </div>
);

export default NotFound;
