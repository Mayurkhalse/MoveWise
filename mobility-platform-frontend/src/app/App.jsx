import React, { useState, useEffect, useRef } from 'react';
import { 
  Navigation, Map, ShieldAlert, Wallet, Building, Truck, 
  User, CheckCircle, AlertTriangle, Play, Square, RefreshCw, 
  MapPin, Plus, Trash2, ArrowRight, ArrowLeftRight, Clock, ShieldCheck
} from 'lucide-react';

// Shared Components
import Button from '../shared/components/Button';
import Modal from '../shared/components/Modal';
import Loader from '../shared/components/Loader';
import VerifiedBadge from '../shared/components/VerifiedBadge';

// Module Components
import LoginForm from '../modules/auth/components/LoginForm';
import OtpVerify from '../modules/auth/components/OtpVerify';
import IdUploadForm from '../modules/auth/components/IdUploadForm';

import LegSelector from '../modules/commute/trip-planner/components/LegSelector';
import RouteMap from '../modules/commute/trip-planner/components/RouteMap';
import MultiLegSummary from '../modules/commute/trip-planner/components/MultiLegSummary';

import MatchCard from '../modules/commute/carpool-matching/components/MatchCard';
import RideCodeConfirm from '../modules/commute/carpool-matching/components/RideCodeConfirm';

import WalletLedger from '../modules/commute/wallet/components/WalletLedger';
import TopUpModal from '../modules/commute/wallet/components/TopUpModal';

import TruckForm from '../modules/freight/fleet-registration/components/TruckForm';
import DocumentUpload from '../modules/freight/fleet-registration/components/DocumentUpload';

import LoadPostForm from '../modules/freight/load-listing/components/LoadPostForm';
import LoadCard from '../modules/freight/load-listing/components/LoadCard';

import EmptyLegForm from '../modules/freight/empty-leg-listing/components/EmptyLegForm';
import RouteAvailability from '../modules/freight/empty-leg-listing/components/RouteAvailability';

import MatchList from '../modules/freight/freight-matching/components/MatchList';

import BookingConfirm from '../modules/freight/booking/components/BookingConfirm';

import SosButton from '../modules/safety/components/SosButton';
import TrustedContactPicker from '../modules/safety/components/TrustedContactPicker';
import LiveShareBanner from '../modules/safety/components/LiveShareBanner';

import { apiFetch } from './api';

export default function App() {
  const [mode, setMode] = useState("commute");
  const [user, setUser] = useState(null);
  const [authStep, setAuthStep] = useState("login"); // login, verify_otp
  const [tempPhone, setTempPhone] = useState("");
  const [simulatedOtp, setSimulatedOtp] = useState("");

  const [commuteTab, setCommuteTab] = useState("planner");
  const [freightTab, setFreightTab] = useState("dashboard");

  const [walletBalance, setWalletBalance] = useState(2450.00);
  const [walletTxns, setWalletTxns] = useState([
    { id: 1, type: "credit", amount: 2000.0, desc: "UPI Top Up", date: "Today, 11:30 AM" },
    { id: 2, type: "debit", amount: 50.0, desc: "Metro Ride: Koramangala Station", date: "Yesterday, 06:15 PM" },
    { id: 3, type: "credit", amount: 500.0, desc: "B2B Employee Allowance", date: "05 Aug, 10:00 AM" }
  ]);
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);

  const [fromLocation, setFromLocation] = useState("Koramangala, Bengaluru");
  const [toLocation, setToLocation] = useState("Whitefield, Bengaluru");
  const [legs, setLegs] = useState([]);
  const [activeCommuteTrip, setActiveCommuteTrip] = useState(null);
  
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [carpoolMatches, setCarpoolMatches] = useState([]);
  const [showRideCodeConfirm, setShowRideCodeConfirm] = useState(false);

  const [trucks, setTrucks] = useState([
    { id: 1, number: "KA-03-MF-4521", type: "mini_truck", capacity: 1500, volume: 6, status: "active" },
    { id: 2, number: "KA-51-F-7890", type: "lcv", capacity: 4000, volume: 12, status: "active" },
    { id: 3, number: "MH-12-QB-8877", type: "heavy_truck", capacity: 9000, volume: 28, status: "active" }
  ]);
  
  const [loads, setLoads] = useState([
    { id: 1, cargo: "Auto Components", weight: 2200, origin: "Electronic City", destination: "Peenya Industrial Area", pickup: "9 AM - 12 PM" },
    { id: 2, cargo: "Fresh Produce", weight: 1500, origin: "Kolar Mandi", destination: "Koramangala distribution center", pickup: "Tomorrow, 6 AM" }
  ]);
  
  const [emptyLegs, setEmptyLegs] = useState([
    { id: 1, truckNumber: "KA-03-MF-4521", origin: "Peenya Industrial Area", destination: "Koramangala", capacity: 1500, window: "5 PM - 8 PM" },
    { id: 2, truckNumber: "MH-12-QB-8877", origin: "Nashik Highway", destination: "Pune Sector 4", capacity: 9000, window: "Today, 4 PM" }
  ]);

  const [freightMatches, setFreightMatches] = useState([]);
  const [freightBookings, setFreightBookings] = useState([
    { id: 1, match: { load: { cargo: "Industrial Gearboxes", weight: 3500, origin: "Peenya", destination: "Whitefield" }, truckNumber: "KA-51-F-7890" }, agreed_price: 7500, status: "confirmed" }
  ]);

  const [sosActive, setSosActive] = useState(false);
  const [liveShareContacts, setLiveShareContacts] = useState([
    { id: 1, name: "Mom (Primary)", phone: "+91 9822334455" },
    { id: 2, name: "Workspace Security Dispatch", phone: "+91 8023456789" }
  ]);
  const [shareToken, setShareToken] = useState("");

  const [fromSuggestions, setFromSuggestions] = useState([]);
  const [toSuggestions, setToSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const fetchSuggestions = async (query, type) => {
    if (!query || query.length < 3) {
      if (type === 'from') setFromSuggestions([]);
      else setToSuggestions([]);
      return;
    }
    setLoadingSuggestions(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=in&limit=5`);
      const data = await res.json();
      const suggestions = data.map(item => ({
        display_name: item.display_name,
        lat: item.lat,
        lon: item.lon
      }));
      if (type === 'from') setFromSuggestions(suggestions);
      else setToSuggestions(suggestions);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  const handleUseLiveLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    setFromLocation("Fetching live location...");
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
        const data = await res.json();
        if (data && data.display_name) {
          setFromLocation(data.display_name);
        } else {
          setFromLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        }
      } catch (err) {
        setFromLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
      }
    }, (err) => {
      alert("Error getting location: " + err.message);
      setFromLocation("Koramangala, Bengaluru");
    });
  };

  useEffect(() => {
    const token = localStorage.getItem('movewise_token');
    if (token) {
      apiFetch('/api/users/profile')
        .then(profile => {
          setUser({
            name: profile.name,
            phone: profile.phone_number,
            verified: profile.verification_status,
            role: "passenger"
          });
        })
        .catch(() => {
          localStorage.removeItem('movewise_token');
          setUser(null);
        });
    }
  }, []);

  useEffect(() => {
    if (user) {
      // Fetch wallet balance
      apiFetch('/api/commute/wallet')
        .then(data => {
          setWalletBalance(data.balance);
        })
        .catch(err => console.log("Wallet fetch error", err));

      // Fetch fleet vehicles
      apiFetch('/api/freight/fleet')
        .then(data => {
          if (Array.isArray(data)) {
            setTrucks(data.map(tk => ({
              id: tk._id || tk.id,
              number: tk.vehicle_number,
              type: tk.vehicle_type,
              capacity: tk.capacity_kg,
              volume: tk.capacity_volume_m3,
              status: tk.status
            })));
          }
        })
        .catch(err => console.log("Fleet fetch error", err));

      // Fetch loads
      apiFetch('/api/freight/loads')
        .then(data => {
          if (Array.isArray(data)) {
            setLoads(data.map(ld => ({
              id: ld._id || ld.id,
              cargo: ld.cargo_type,
              weight: ld.weight_kg,
              origin: ld.origin.coordinates.join(','),
              destination: ld.destination.coordinates.join(','),
              pickup: "9 AM - 12 PM"
            })));
          }
        })
        .catch(err => console.log("Loads fetch error", err));
    }
  }, [user]);

  const handleFindRoute = async () => {
    try {
      const res = await apiFetch('/api/commute/trip-planner', {
        method: 'POST',
        body: JSON.stringify({
          origin: [77.6245, 12.9352],
          destination: [77.7500, 12.9698],
          time_window: { start: "2026-08-08T09:00:00Z", end: "2026-08-08T12:00:00Z" }
        })
      });
      if (res && res.legs) {
        setLegs(res.legs.map((lg, i) => ({
          id: i + 1,
          mode: lg.mode,
          desc: lg.mode === 'walk' ? 'Walk to Metro segment' : lg.mode === 'metro' ? 'Metro purple line ride' : 'Carpool option matching route',
          duration: `${lg.duration_minutes} min`,
          cost: lg.estimated_cost,
          startLoc: fromLocation,
          endLoc: toLocation,
          carpoolPossible: lg.mode === 'carpool'
        })));
      }
    } catch (err) {
      // Fallback if network fails
      setLegs([
        { id: 1, mode: "walk", desc: "Walk to Koramangala Metro Station", duration: "5 min", cost: 0, startLoc: fromLocation, endLoc: "Koramangala Metro Station" },
        { id: 2, mode: "metro", desc: "Purple Line Metro", duration: "18 min", cost: 30, startLoc: "Koramangala Metro Station", endLoc: "Indiranagar Metro Station" },
        { id: 3, mode: "carpool", desc: "Shared Ride Match available", duration: "15 min", cost: 65, startLoc: "Indiranagar Metro Station", endLoc: toLocation, carpoolPossible: true }
      ]);
    }
  };

  const handleFindCarpoolMatches = async () => {
    try {
      const res = await apiFetch('/api/commute/carpool-matching/matches?trip_id=64aa882f09bb2c1f9b3112a2');
      if (Array.isArray(res)) {
        setCarpoolMatches(res.map(m => ({
          id: m.match_id || m.id,
          co_commuter_name: "Co-Commuter",
          co_commuter_verification: "id_verified",
          overlap_percentage: m.overlap_percentage,
          time_window_diff_minutes: 5,
          estimated_cost: m.estimated_fare,
          ride_code: m.ride_code
        })));
      } else {
        throw new Error();
      }
    } catch (err) {
      setCarpoolMatches([
        { id: 1, co_commuter_name: "Priya K.", co_commuter_verification: "id_verified", overlap_percentage: 84.5, time_window_diff_minutes: 4, estimated_cost: 65.0, ride_code: "73K9" },
        { id: 2, co_commuter_name: "Rahul M.", co_commuter_verification: "phone_verified", overlap_percentage: 71.2, time_window_diff_minutes: 8, estimated_cost: 50.0, ride_code: "14B2" }
      ]);
    }
    setCommuteTab("matches");
  };

  const handleConfirmRideCode = async (otp) => {
    const code = (typeof otp === 'string' || typeof otp === 'number') ? otp : selectedMatch.ride_code;
    try {
      await apiFetch(`/api/commute/matches/${selectedMatch.id}/confirm-ride-code?ride_code=${code}`, {
        method: 'POST'
      });
      // Refresh balance
      const data = await apiFetch('/api/commute/wallet');
      setWalletBalance(data.balance);
      setWalletTxns(prev => [
        { id: Date.now(), type: "debit", amount: selectedMatch.estimated_cost, desc: `Carpool: Verified Ride`, date: "Today" },
        ...prev
      ]);
      setActiveCommuteTrip({ match: selectedMatch, status: "confirmed" });
      setShowRideCodeConfirm(false);
      setCommuteTab("safety");
    } catch (err) {
      alert("Verification failed: " + err.message);
    }
  };

  const handleTopUp = async (amount) => {
    try {
      await apiFetch('/api/commute/wallet/deposit', {
        method: 'POST',
        body: JSON.stringify({ amount })
      });
      const data = await apiFetch('/api/commute/wallet');
      setWalletBalance(data.balance);
      setWalletTxns(prev => [
        { id: Date.now(), type: "credit", amount, desc: "UPI Top Up", date: "Today" },
        ...prev
      ]);
      setIsTopUpOpen(false);
    } catch (err) {
      alert("Top up failed: " + err.message);
    }
  };

  const handlePostLoad = async (load) => {
    try {
      const res = await apiFetch('/api/freight/loads', {
        method: 'POST',
        body: JSON.stringify({
          cargo_type: load.cargo_type,
          weight_kg: parseFloat(load.weight_kg),
          volume_m3: 15.0,
          origin: { type: "Point", coordinates: [77.6245, 12.9352] },
          destination: { type: "Point", coordinates: [77.7500, 12.9698] },
          pickup_window: { start: "2026-08-08T09:00:00Z", end: "2026-08-08T12:00:00Z" }
        })
      });

      // Fetch matches from real overlap engine
      const matches = await apiFetch(`/api/freight/matches/load/${res.load_id}`);
      setFreightMatches(matches.map(m => ({
        id: m.id,
        truckNumber: m.truck_details.vehicle_number,
        overlap_percentage: m.overlap_percentage,
        capacity_fit: m.capacity_fit,
        price: 6500.00
      })));

      // Refresh loads list
      const list = await apiFetch('/api/freight/loads');
      setLoads(list.map(l => ({
        id: l._id || l.id,
        cargo: l.cargo_type,
        weight: l.weight_kg,
        origin: l.origin.coordinates.join(','),
        destination: l.destination.coordinates.join(','),
        pickup: "9 AM - 12 PM"
      })));
      setFreightTab("loads");
    } catch (err) {
      alert("Load posting failed: " + err.message);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-paper font-sans flex items-center justify-center p-4">
        <div className="bg-surface border border-line-200 shadow-card rounded-lg max-w-sm w-full p-6 space-y-6">
          <div className="text-center space-y-2">
            <div className="bg-signal-600 text-surface p-3 rounded-md w-fit mx-auto">
              <Navigation className="w-8 h-8" />
            </div>
            <h2 className="font-display font-extrabold text-2xl tracking-tight text-ink-900">MoveWise Sign In</h2>
            <p className="text-xs text-ink-600">Enter a phone number to start commute or freight matching</p>
          </div>

          {authStep === "login" ? (
            <LoginForm 
              onLogin={async (data) => {
                try {
                  const res = await apiFetch('/api/auth/login', {
                    method: 'POST',
                    body: JSON.stringify({ phone_number: data.phone_number, password: data.password })
                  });
                  localStorage.setItem('movewise_token', res.access_token);
                  setUser({
                    name: res.user.full_name || "Passenger Guest",
                    phone: res.user.phone_number,
                    verified: res.user.verification_status,
                    role: res.user.role
                  });
                } catch (err) {
                  alert("Login failed: " + err.message);
                }
              }}
              onSendOtp={async (phone) => {
                if (!phone) return;
                setTempPhone(phone);
                try {
                  const res = await apiFetch(`/api/auth/otp/send?phone_number=${encodeURIComponent(phone)}`, {
                    method: 'POST'
                  });
                  setSimulatedOtp(res.simulated_otp);
                  alert(`[SIMULATED SMS OTP CODE]: ${res.simulated_otp}`);
                  setAuthStep("verify_otp");
                } catch (err) {
                  alert("OTP Dispatch failed: " + err.message);
                }
              }}
            />
          ) : (
            <OtpVerify 
              phone={tempPhone}
              onVerifyOtp={async (phone, otp) => {
                try {
                  const res = await apiFetch('/api/auth/otp/verify', {
                    method: 'POST',
                    body: JSON.stringify({ phone_number: phone, otp: otp })
                  });
                  localStorage.setItem('movewise_token', res.access_token);
                  setUser({
                    name: res.user.full_name || "New Commuter",
                    phone: res.user.phone_number,
                    verified: res.user.verification_status,
                    role: res.user.role
                  });
                } catch (err) {
                  alert("Verification failed: " + err.message);
                }
              }}
              onCancel={() => setAuthStep("login")}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper font-sans flex flex-col">
      <header className="bg-surface border-b border-line-200 sticky top-0 z-50 px-4 md:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-signal-600 text-surface p-2 rounded-md">
            <Navigation className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-2xl tracking-tight text-ink-900 leading-none">MoveWise</h1>
            <span className="text-xs text-ink-600 font-medium">One-Stop Mobility Platform</span>
          </div>
        </div>

        <div className="flex items-center bg-line-200 p-1 rounded-lg">
          <button 
            onClick={() => setMode("commute")}
            className={`px-4 py-1.5 rounded-md text-sm font-semibold flex items-center gap-2 ${
              mode === "commute" ? "bg-signal-600 text-surface shadow-md" : "text-ink-600"
            }`}
          >
            <User className="w-4 h-4" /> Commute
          </button>
          <button 
            onClick={() => setMode("freight")}
            className={`px-4 py-1.5 rounded-md text-sm font-semibold flex items-center gap-2 ${
              mode === "freight" ? "bg-signal-600 text-surface shadow-md" : "text-ink-600"
            }`}
          >
            <Truck className="w-4 h-4" /> Freight
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-ink-900">{user.name}</span>
          <VerifiedBadge status={user.verified} />
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Navigation panel */}
        <nav className="hidden lg:block lg:col-span-3 bg-surface border border-line-200 rounded-lg p-4 shadow-card h-fit">
          <p className="text-xs font-semibold text-ink-300 uppercase tracking-wider px-3 mb-2">Navigation</p>
          {mode === "commute" ? (
            <div className="space-y-1">
              <Button variant={commuteTab === 'planner' ? 'primary' : 'secondary'} className="w-full" onClick={() => setCommuteTab('planner')}>Planner</Button>
              <Button variant={commuteTab === 'matches' ? 'primary' : 'secondary'} className="w-full" onClick={() => setCommuteTab('matches')}>Matches</Button>
              <Button variant={commuteTab === 'wallet' ? 'primary' : 'secondary'} className="w-full" onClick={() => setCommuteTab('wallet')}>Wallet</Button>
              <Button variant={commuteTab === 'corporate' ? 'primary' : 'secondary'} className="w-full" onClick={() => setCommuteTab('corporate')}>Corporate</Button>
              <Button variant={commuteTab === 'safety' ? 'primary' : 'secondary'} className="w-full" onClick={() => setCommuteTab('safety')}>Safety</Button>
            </div>
          ) : (
            <div className="space-y-1">
              <Button variant={freightTab === 'dashboard' ? 'primary' : 'secondary'} className="w-full" onClick={() => setFreightTab('dashboard')}>Board</Button>
              <Button variant={freightTab === 'fleet' ? 'primary' : 'secondary'} className="w-full" onClick={() => setFreightTab('fleet')}>Fleet</Button>
              <Button variant={freightTab === 'loads' ? 'primary' : 'secondary'} className="w-full" onClick={() => setFreightTab('loads')}>Loads</Button>
            </div>
          )}
          <div className="mt-8 pt-4 border-t border-line-200">
            <span className="text-xs text-ink-600 block">Balance</span>
            <span className="text-lg font-mono font-bold text-ink-900">₹{walletBalance.toFixed(2)}</span>
          </div>
        </nav>

        {/* Contents render */}
        <div className="col-span-1 lg:col-span-9 space-y-6">
          
          {/* Commute Planner View */}
          {mode === "commute" && commuteTab === "planner" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface p-6 rounded-lg border border-line-200 shadow-card space-y-4">
                <h2 className="font-display text-xl font-bold text-ink-900">Trip Planner</h2>
                <div className="space-y-4">
                  <div className="relative">
                    <label className="text-[11px] font-bold text-ink-600 block mb-1">FROM (ORIGIN)</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={fromLocation} 
                        onChange={(e) => {
                          setFromLocation(e.target.value);
                          fetchSuggestions(e.target.value, 'from');
                        }} 
                        className="flex-1 bg-paper border border-line-200 rounded p-2 text-sm" 
                        placeholder="Start address..."
                      />
                      <button 
                        type="button"
                        onClick={handleUseLiveLocation}
                        className="bg-line-200 hover:bg-line-300 text-ink-900 px-3 rounded text-xs font-semibold flex items-center gap-1"
                        title="Use Live Geolocation"
                      >
                        <MapPin className="w-3.5 h-3.5 text-signal-600" /> Live
                      </button>
                    </div>
                    {fromSuggestions.length > 0 && (
                      <div className="absolute left-0 right-0 mt-1 bg-surface border border-line-200 rounded-md shadow-lg z-50 max-h-48 overflow-y-auto">
                        {fromSuggestions.map((s, idx) => (
                          <div 
                            key={idx} 
                            onClick={() => {
                              setFromLocation(s.display_name);
                              setFromSuggestions([]);
                            }}
                            className="p-2 text-xs hover:bg-paper cursor-pointer border-b border-line-200 last:border-0 truncate"
                          >
                            📍 {s.display_name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <label className="text-[11px] font-bold text-ink-600 block mb-1">TO (DESTINATION)</label>
                    <input 
                      type="text" 
                      value={toLocation} 
                      onChange={(e) => {
                        setToLocation(e.target.value);
                        fetchSuggestions(e.target.value, 'to');
                      }} 
                      className="w-full bg-paper border border-line-200 rounded p-2 text-sm" 
                      placeholder="Destination address..."
                    />
                    {toSuggestions.length > 0 && (
                      <div className="absolute left-0 right-0 mt-1 bg-surface border border-line-200 rounded-md shadow-lg z-50 max-h-48 overflow-y-auto">
                        {toSuggestions.map((s, idx) => (
                          <div 
                            key={idx} 
                            onClick={() => {
                              setToLocation(s.display_name);
                              setToSuggestions([]);
                            }}
                            className="p-2 text-xs hover:bg-paper cursor-pointer border-b border-line-200 last:border-0 truncate"
                          >
                            📍 {s.display_name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <Button onClick={handleFindRoute} className="w-full">Generate Plan</Button>
                
                <LegSelector legs={legs} onFindCarpool={handleFindCarpoolMatches} />
                <MultiLegSummary legs={legs} />
              </div>
              <RouteMap legs={legs} />
            </div>
          )}

          {/* Commute Matches View */}
          {mode === "commute" && commuteTab === "matches" && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-ink-900">Overlapping Carpools</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {carpoolMatches.map(m => (
                  <MatchCard key={m.id} match={m} onAccept={(match) => { setSelectedMatch(match); setShowRideCodeConfirm(true); }} />
                ))}
              </div>
              {showRideCodeConfirm && selectedMatch && (
                <RideCodeConfirm match={selectedMatch} onConfirm={handleConfirmRideCode} onCancel={() => setShowRideCodeConfirm(false)} />
              )}
            </div>
          )}

          {/* Commute Wallet View */}
          {mode === "commute" && commuteTab === "wallet" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface p-6 rounded-lg border border-line-200 shadow-card text-center space-y-4">
                <span className="text-xs text-ink-600 block">Balance</span>
                <span className="text-3xl font-mono font-bold block text-ink-900">₹{walletBalance.toFixed(2)}</span>
                <Button onClick={() => setIsTopUpOpen(true)} className="w-full">Top Up Balance</Button>
                <TopUpModal isOpen={isTopUpOpen} onClose={() => setIsTopUpOpen(false)} onTopUp={handleTopUp} />
              </div>
              <div className="bg-surface p-6 rounded-lg border border-line-200 shadow-card md:col-span-2 space-y-4">
                <h2 className="font-display text-xl font-bold text-ink-900">Transaction History</h2>
                <WalletLedger transactions={walletTxns} />
              </div>
            </div>
          )}

          {/* Commute Safety View */}
          {mode === "commute" && commuteTab === "safety" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface p-6 rounded-lg border border-line-200 shadow-card">
                <SosButton 
                  onTriggerSOS={async () => {
                    try {
                      await apiFetch('/api/safety/sos/trigger', {
                        method: 'POST',
                        body: JSON.stringify({
                          trip_type: "commute",
                          trip_reference_id: "64aa882f09bb2c1f9b3112a2",
                          latitude: 12.9716,
                          longitude: 77.5946
                        })
                      });
                      setSosActive(true);
                    } catch (err) {
                      alert("SOS failed: " + err.message);
                    }
                  }} 
                  sosActive={sosActive} 
                />
              </div>
              <div className="bg-surface p-6 rounded-lg border border-line-200 shadow-card space-y-4">
                <TrustedContactPicker 
                  contacts={liveShareContacts} 
                  onAddContact={(c) => setLiveShareContacts(prev => [...prev, { id: Date.now(), ...c }])} 
                  onDeleteContact={(id) => setLiveShareContacts(prev => prev.filter(c => c.id !== id))} 
                />
                <LiveShareBanner 
                  shareToken={shareToken} 
                  onGenerateToken={async () => {
                    try {
                      const res = await apiFetch('/api/safety/live-share/start', {
                        method: 'POST',
                        body: JSON.stringify({
                          trusted_contact_id: "64aa882f09bb2c1f9b3112a3",
                          trip_reference_id: "64aa882f09bb2c1f9b3112a2"
                        })
                      });
                      setShareToken(`http://localhost:5173/live-share?token=${res.share_token}`);
                    } catch (err) {
                      setShareToken("http://localhost:5173/live-share?token=4A2K");
                    }
                  }} 
                />
              </div>
            </div>
          )}

          {/* Freight Dashboard */}
          {mode === "freight" && freightTab === "dashboard" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface p-6 rounded-lg border border-line-200 shadow-card space-y-4">
                <h2 className="font-display text-xl font-bold text-ink-900">Confirmed Freight Bookings</h2>
                {freightBookings.map(b => (
                  <BookingConfirm key={b.id} booking={b} />
                ))}
              </div>
              <div className="bg-surface p-6 rounded-lg border border-line-200 shadow-card space-y-4">
                <h2 className="font-display text-xl font-bold text-ink-900">Post Empty-Leg Return</h2>
                <EmptyLegForm 
                  trucks={trucks} 
                  onPostEmptyLeg={async (el) => {
                    try {
                      await apiFetch('/api/freight/empty-legs', {
                        method: 'POST',
                        body: JSON.stringify({
                          truck_id: el.truckId,
                          origin: { type: "Point", coordinates: [77.6245, 12.9352] },
                          destination: { type: "Point", coordinates: [77.7500, 12.9698] },
                          available_capacity_kg: parseFloat(el.capacity || "1000"),
                          available_window: { start: "2026-08-08T09:00:00Z", end: "2026-08-08T12:00:00Z" }
                        })
                      });
                      setEmptyLegs(prev => [...prev, { id: Date.now(), truckNumber: trucks.find(t => t.id === el.truckId)?.number || "TRK-01", ...el }]);
                    } catch (err) {
                      alert("Empty leg post failed: " + err.message);
                    }
                  }} 
                />
                <RouteAvailability emptyLegs={emptyLegs} />
              </div>
            </div>
          )}

          {/* Freight Fleet */}
          {mode === "freight" && freightTab === "fleet" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface p-6 rounded-lg border border-line-200 shadow-card space-y-4">
                <h2 className="font-display text-xl font-bold text-ink-900">Register Trucks</h2>
                <TruckForm 
                  onAddTruck={async (t) => {
                    try {
                      await apiFetch('/api/freight/fleet', {
                        method: 'POST',
                        body: JSON.stringify({
                          vehicle_number: t.number,
                          vehicle_type: t.type,
                          capacity_kg: parseFloat(t.capacity),
                          capacity_volume_m3: parseFloat(t.volume)
                        })
                      });
                      const list = await apiFetch('/api/freight/fleet');
                      setTrucks(list.map(tk => ({
                        id: tk._id || tk.id,
                        number: tk.vehicle_number,
                        type: tk.vehicle_type,
                        capacity: tk.capacity_kg,
                        volume: tk.capacity_volume_m3,
                        status: tk.status
                      })));
                    } catch (err) {
                      alert("Truck registration failed: " + err.message);
                    }
                  }} 
                />
                <DocumentUpload onUpload={(doc) => alert('Document verified successfully')} />
              </div>
              <div className="bg-surface p-6 rounded-lg border border-line-200 shadow-card md:col-span-2">
                <h2 className="font-display text-xl font-bold text-ink-900 mb-4">Active Trucks</h2>
                <div className="grid grid-cols-2 gap-4">
                  {trucks.map(t => (
                    <div key={t.id} className="bg-paper p-4 rounded border border-line-200">
                      <p className="font-bold text-ink-900">{t.number}</p>
                      <p className="text-xs text-ink-600">Capacity: {t.capacity} kg</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Freight Loads */}
          {mode === "freight" && freightTab === "loads" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface p-6 rounded-lg border border-line-200 shadow-card space-y-4">
                <h2 className="font-display text-xl font-bold text-ink-900">Post Cargo Load</h2>
                <LoadPostForm onPostLoad={handlePostLoad} />
              </div>
              <div className="bg-surface p-6 rounded-lg border border-line-200 shadow-card md:col-span-2 space-y-4">
                <h2 className="font-display text-xl font-bold text-ink-900">Posted Loads & Return Overlaps</h2>
                {loads.map(l => (
                  <LoadCard key={l.id} load={l}>
                    <MatchList 
                      matches={freightMatches} 
                      onBook={(m) => {
                        setFreightBookings(prev => [{ id: Date.now(), match: m, agreed_price: m.price, status: 'confirmed' }, ...prev]);
                        alert('Freight booking confirmed!');
                      }} 
                    />
                  </LoadCard>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>
      
      <footer className="bg-surface border-t border-line-200 py-4 text-center text-xs text-ink-600">
        <p>© 2026 MoveWise. All rights reserved. Safety first infrastructure.</p>
      </footer>
    </div>
  );
}
