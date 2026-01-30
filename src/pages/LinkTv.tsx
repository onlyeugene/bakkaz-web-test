import React, { useState, useEffect } from "react";
import Logo from "../assets/Logo.svg";
import QRCode from "../components/QrCode";
import { api } from "../hooks/api";
import type { LinkTVState } from "../types";

const LinkTV: React.FC = () => {
  const [state, setState] = useState<LinkTVState>({
    step: "initial",
    code: "",
  });

  useEffect(() => {
    // Generate TV code on mount
    const generateCode = async () => {
      const code = await api.generateTVCode();
      setState((prev) => ({ ...prev, code }));
    };
    generateCode();
  }, []);

  const handleLinkTV = async () => {
    setState((prev) => ({ ...prev, step: "waiting" }));

    const result = await api.linkTV(state.code);

    if (result.success) {
      setState((prev) => ({
        ...prev,
        step: "success",
        message: result.message,
      }));
    } else {
      setState((prev) => ({ ...prev, step: "error", message: result.message }));
    }
  };

  const handleTryAgain = () => {
    setState({ step: "initial", code: state.code });
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative">
      <div className="w-full max-w-4xl">
        {/* Logo */}
        <div className="flex justify-center mb-12">
          <img src={Logo}alt="" />
        </div>

        {/* Main Card */}
        <div className="bg-[#0A0A0A] rounded-2xl p-12 shadow-2xl">
          <h1 className="text-2xl font-semibold text-center text-white mb-8">
            Link Your TV Using the Logosum App
          </h1>

          <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
            {/* Instructions */}
            <div className="flex-1 text-white space-y-3">
              <ol className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-3 font-semibold">1.</span>
                  <span>Open the logosum App on your phone</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 font-semibold">2.</span>
                  <span>Go to Profile → Settings</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 font-semibold">3.</span>
                  <span>Tap "Link TV Device"</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 font-semibold">4.</span>
                  <div>
                    <p className="mb-2">
                      • Scan the QR Code displayed on your TV
                    </p>
                    <p className="text-center font-bold my-4">OR</p>
                    <p className="mb-2">
                      • Enter the 14-digit login code shown below
                    </p>
                    <div className=" rounded-lg p-4 text-center my-3">
                        <p className="text-2xl font-mono tracking-wider text-[#CEC4FC]">
                        {state.code}
                      </p>
                    </div>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 font-semibold">5.</span>
                  <span>Confirm on your phone to log in instantly</span>
                </li>
              </ol>
            </div>

            {/* QR Code and Status */}
            <div className="flex-shrink-0">
              <div className="">
                {/* QR Code Container */}
                <div className="bg-white rounded-2xl p-6 w-64 h-64 flex items-center justify-center">
                  <QRCode data={state.code} />
                </div>

                {/* Status Overlays */}
                {state.step === "waiting" && (
                  <div className="absolute inset-0 bg-black/80 rounded-2xl flex flex-col items-center justify-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent mb-4"></div>
                    <p className="text-white text-center text-[31px] font-medium">
                      Waiting for confirmation on your phone
                    </p>
                  </div>
                )}

                {state.step === "success" && (
                  <div className="absolute inset-0 bg-black/90 rounded-2xl flex flex-col items-center justify-center">
                    <div className="bg-green-500 rounded-full w-20 h-20 flex items-center justify-center mb-4">
                      <svg
                        className="w-12 h-12 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="text-white text-[39px] font-medium mb-2">
                      TV Linked Successfully
                    </p>
                    <p className="text-gray-300 text-center text-[31px] px-6">
                      Enjoy your experience using logosum TV
                    </p>
                  </div>
                )}

                {state.step === "error" && (
                  <div className="absolute inset-0 bg-black/90 rounded-2xl flex flex-col items-center justify-center p-6">
                    <div className="bg-red-500 rounded-full w-20 h-20 flex items-center justify-center mb-4">
                      <svg
                        className="w-12 h-12 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </div>
                    <p className="text-white text-[39px] font-medium mb-2">
                      Unable to Connect
                    </p>
                    <p className="text-gray-300 text-center text-[31px] mb-6">
                      Please check your internet connection and try again.
                    </p>
                    <button
                      onClick={handleTryAgain}
                      className="px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      Try Again
                    </button>
                  </div>
                )}

                {/* Scan to sign in label */}
                <p className="text-center text-gray-400 mt-4 text-sm">
                  Scan to sign in
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Test Button (for demonstration) */}
        {state.step === "initial" && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleLinkTV}
              className="px-8 py-3  text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
            >
              Simulate Phone Link
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LinkTV;
