import React, { useEffect, useState } from "react";
import Success from "../assets/application_success.png";
import { Footer } from "../Components-LandingPage/Footer";
import "./ApplicationStatusScreen.css";
import { useParams, useNavigate } from "react-router-dom";
import { Header } from "../Components-LandingPage/Header";
import api from "../api/axios";

export const ApplicationStatusScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { appliedJobs } = useJobs();

  const appliedJob = appliedJobs.find(
    (item) => String(item.id) === String(id)
  );

  const job = appliedJob
    ? {
      title: appliedJob.job?.title,
      company: appliedJob.job?.company?.name,
    }
    : {};


  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/Job-portal/jobseeker");
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);
  return (
    <div className="success-page">
      <Header />

      <div className="success-container">
        <img
          src={Success}
          alt="Application submitted"
          className="success-image"
        />

        <h2 className="success-title">Congratulations!</h2>

        <p className="success-text">
          You have successfully applied to the{" "}
          <span className="job-title">
            {job.title || "this job"}
          </span>{" "}
          position on {job.company || "the company"}
        </p>

        <p className="redirect-text">
          Redirecting to home in 3 seconds...
        </p>
      </div>


      <Footer />
    </div>
  );
};
