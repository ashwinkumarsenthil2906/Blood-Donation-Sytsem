import React from "react";
import Layout from "../../components/shared/Layout/Layout";
import { useSelector } from "react-redux";

const AdminHome = () => {
  const { user } = useSelector((state) => state.auth);
  return (
    <Layout>
      <div className="container">
        <div className="d-felx flex-column mt-4">
          <h1>
            Welcome Admin <i className="text-success">{user?.name}</i>
          </h1>
          <h3>Blood Donation App </h3>
          <hr />
          <p>
         The Blood Donation System is a centralized, secure, and user-centric platform designed to facilitate and manage the end-to-end process of blood donation, inventory management, and request fulfillment. It serves as a vital link between blood donors, recipients, hospitals, and blood banks.
          <ul>
            <li>
          🩸 Manage blood inventory across all blood groups
            </li>
            <li>
          👤 Monitor and approve donor registrations
             </li><li>
          🏥 Manage hospitals and blood request approvals
            </li><li>
          📊 Track donation history and request analytics
             </li><li>
          🔒 Ensure data accuracy and system security
          </li>
          </ul>
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default AdminHome;
