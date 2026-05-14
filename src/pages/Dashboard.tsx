import { useEffect } from "react";

import DashboardLayout from "../components/dashboard/DashboardLayout";

import { socket } from "../socket/socket";

const Dashboard = () => {

  useEffect(() => {

    socket.emit(
      "join_room",
      "general"
    );

    return () => {
      socket.off("join_room");
    };

  }, []);

  return <DashboardLayout />;
};

export default Dashboard;