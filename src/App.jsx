import React, { useState, useEffect } from "react";
import "./App.css";

function ResponsiveStudentInfo() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const student = {
    name: "A SNEHA",
    id: "2400032254",
    branch: "Computer Science and Engineering",
    college: "KL University",
  };

  return (
    <div className="container">
      <h1 className="title">{'\u{1F393}'} Student Information</h1>
      <div className={`card ${isMobile ? "verticalCard" : "horizontalCard"}`}>
        <div className="field name">{student.name}</div>
        <div className="field id">{student.id}</div>
        <div className="field branch">{student.branch}</div>
        <div className="field college">{student.college}</div>
      </div>
    </div>
  );
}

export default ResponsiveStudentInfo;
