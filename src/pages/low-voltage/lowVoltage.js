import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import LVItSolution from "./ItSolution";
import LVFireAlarm from "./FireAlarm";
import LVAccessControl from "./AccessControl";
import LVSmartHome from "./SmartHome";
import LVCyberSecurty from "./CyberSecurty";
import LVCctv from "./Cctv";

export default function LowVoltage() {
  return (
    <section className="page low-voltage">
      <div className="container">
        <h2>Low Voltage Systems</h2>



        <div className="lv-content">
          <Routes>
            {/* default */}
            <Route index element={<LVItSolution />} />

            <Route path="it-solution" element={<LVItSolution />} />
            <Route path="fire-alarm" element={<LVFireAlarm />} />
            <Route path="access-control" element={<LVAccessControl />} />
            <Route path="smart-home" element={<LVSmartHome />} />
            <Route path="cyber-security" element={<LVCyberSecurty />} />
            <Route path="cctv" element={<LVCctv />} />
          </Routes>
        </div>
      </div>
    </section>
  );
}
