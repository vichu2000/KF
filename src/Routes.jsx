import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";

import ServiceDeliveryEfficiency from './modules/service-delivery-efficiency';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Only Service Delivery & Efficiency page - all routes lead here */}
        <Route path="/" element={<ServiceDeliveryEfficiency />} />
        <Route path="/service-delivery-efficiency" element={<ServiceDeliveryEfficiency />} />
        <Route path="*" element={<ServiceDeliveryEfficiency />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;