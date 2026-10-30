import React, { useState, useMemo, useEffect, useCallback } from "react";
import { MapContainer, TileLayer, Marker, Popup, Tooltip, useMap } from "react-leaflet";
import L from "leaflet";
import { Search, MapPin, Utensils, Navigation, RotateCcw, ShieldCheck, Clock, Layers, ChevronRight, Eye, HeartHandshake, X, Compass, Building2, ChevronDown, ChevronUp, Plus } from "lucide-react";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({ iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png", iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png", shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png" });

const DEFAULT_CENTER = [28.6080, 77.0900];
const DEFAULT_ZOOM = 12;

const PRIMARY_HUBS = [
  { id: "hub-dwarka", name: "Dwarka Food Rescue Zone", shortName: "Dwarka Sector 3-6", zoneCode: "NCR-ZONE-W1", center: [28.6010, 77.0580], radiusKm: 4.5, description: "High-density residential and educational hub with university dining halls and sweet shops.", landmarks: ["NSUT Campus","Sector 6 Market","Dwarka Mor","Sector 12 Metro"] },
  { id: "hub-chanakyapuri", name: "Diplomatic Enclave Hub", shortName: "Diplomatic Enclave", zoneCode: "NCR-ZONE-C2", center: [28.5975, 77.1724], radiusKm: 4.0, description: "Luxury hotel banquets, diplomatic kitchens, and large catering hubs with high-volume surplus.", landmarks: ["Taj Palace","Sardar Patel Marg","Embassy Row","Dhaula Kuan"] },
  { id: "hub-janakpuri", name: "Janakpuri & West Delhi Zone", shortName: "Janakpuri West", zoneCode: "NCR-ZONE-W2", center: [28.6219, 77.0878], radiusKm: 3.8, description: "Commercial market district, banquet halls, and community kitchens.", landmarks: ["District Centre","Janakpuri West Metro","Tilak Nagar","Caterers Row"] },
  { id: "hub-cp", name: "Central Delhi & Connaught Hub", shortName: "Connaught Place", zoneCode: "NCR-ZONE-C1", center: [28.6315, 77.2167], radiusKm: 3.5, description: "Historic restaurants, bakeries, and central NGO redistribution hubs.", landmarks: ["Inner Circle","Barakhamba Road","Shivaji Stadium","Bangla Sahib"] }
];

const PARTNER_HUBS = [
  { id: "partner-taj", name: "Taj Palace Banquet Kitchen", rating: 4.98, reviewsCount: 48, address: "Sardar Patel Marg, Diplomatic Enclave, New Delhi", lat: 28.5975, lng: 77.1724, totalRescuedKg: 3450 },
  { id: "partner-nsut", name: "NSUT Campus Dining Hall", rating: 4.95, reviewsCount: 52, address: "NSUT Main Campus, Sector 3, Dwarka, New Delhi", lat: 28.6100, lng: 77.0380, totalRescuedKg: 1820 },
  { id: "partner-bikanervala", name: "Bikanervala Sweets Dwarka", rating: 4.89, reviewsCount: 36, address: "Sector 6 Dwarka, New Delhi", lat: 28.5861, lng: 77.0789, totalRescuedKg: 940 },
  { id: "partner-imperial", name: "The Grand Imperial Caterers", rating: 4.85, reviewsCount: 29, address: "Janakpuri West, New Delhi", lat: 28.6219, lng: 77.0878, totalRescuedKg: 1420 }
];

function calcDist(lat1,lon1,lat2,lon2) {
  if(!lat1||!lon1||!lat2||!lon2) return 2.5;
  const R=6371,dLat=(lat2-lat1)*Math.PI/180,dLon=(lon2-lon1)*Math.PI/180;
  const a=Math.sin(dLat/2)**2+Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return parseFloat((R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a))).toFixed(1));
}

function createFoodIcon(listing) {
  const isVeg=listing.is_veg!==false&&listing.dietary_type!=="NON_VEGETARIAN";
  const servings=listing.available_servings??listing.quantity_servings??50;
  const bc=isVeg?"#16a34a":"#dc2626",bg=isVeg?"#dcfce7":"#fee2e2";
  return L.divIcon({ className:"", html:`<div style="position:relative;cursor:pointer;"><div style="background:#fff;border:2.5px solid ${bc};border-radius:9999px;padding:4px 10px 4px 6px;display:flex;align-items:center;gap:6px;box-shadow:0 8px 20px rgba(0,0,0,0.2);white-space:nowrap;"><span style="width:22px;height:22px;border-radius:50%;background:${bg};color:${bc};display:flex;align-items:center;justify-content:center;font-size:12px;">${isVeg?"🥗":"🍗"}</span><div><div style="font-weight:800;font-size:11px;color:#18181b;">${servings}<span style="font-size:9px;font-weight:600;color:#71717a;"> srv</span></div><div style="font-size:9px;font-weight:700;color:${bc};">${isVeg?"🟢 Veg":"🔺 Non-Veg"}</div></div></div><div style="position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:6px solid ${bc};"></div></div>`, iconSize:[130,38], iconAnchor:[65,40], popupAnchor:[0,-40] });
}

function createPartnerIcon() {
  return L.divIcon({ className:"", html:`<div style="position:relative;cursor:pointer;"><div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#FF5722,#ea580c);border:2.5px solid #fff;box-shadow:0 8px 20px rgba(234,88,12,0.45);display:flex;align-items:center;justify-content:center;font-size:15px;">🍽️</div><div style="position:absolute;top:-4px;right:-4px;width:14px;height:14px;border-radius:50%;background:#10b981;border:2px solid #fff;"></div></div>`, iconSize:[40,40], iconAnchor:[20,20], popupAnchor:[0,-22] });
}

function createDemandIcon(req) {
  const ok=req.status==="APPROVED"||req.status==="READY_FOR_PICKUP";
  const bc=ok?"#2563eb":"#7c3aed",bg=ok?"#dbeafe":"#ede9fe";
  const servings=req.requested_servings||50;
  return L.divIcon({ className:"", html:`<div style="position:relative;cursor:pointer;"><div style="background:#fff;border:2.5px solid ${bc};border-radius:9999px;padding:4px 10px 4px 6px;display:flex;align-items:center;gap:6px;box-shadow:0 8px 20px rgba(124,58,237,0.3);white-space:nowrap;"><span style="width:22px;height:22px;border-radius:50%;background:${bg};color:${bc};display:flex;align-items:center;justify-content:center;font-size:11px;">🤝</span><div><div style="font-weight:800;font-size:11px;color:#18181b;">${servings}<span style="font-size:9px;font-weight:600;color:#71717a;"> needed</span></div><div style="font-size:8.5px;font-weight:700;color:${bc};">${ok?"CONFIRMED":"ACTIVE DEMAND"}</div></div></div><div style="position:absolute;bottom:-5px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:5px solid ${bc};"></div></div>`, iconSize:[120,36], iconAnchor:[60,38], popupAnchor:[0,-38] });
}

function createClusterIcon(hub,{availableCount,totalServings,activeRequestsCount}) {
  const hasFood=totalServings>0;
  const bc=hasFood?"#FF5722":"#3b82f6",gr=hasFood?"linear-gradient(135deg,#FF5722,#ea580c)":"#3b82f6";
  const count=hasFood?availableCount:activeRequestsCount;
  const sub=hasFood?`${totalServings} meals`:`${activeRequestsCount} requests`;
  const sc=hasFood?"#fb923c":"#93c5fd";
  return L.divIcon({ className:"", html:`<div style="position:relative;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;"><div style="position:absolute;width:72px;height:72px;border-radius:50%;background:${hasFood?"rgba(255,87,34,0.2)":"rgba(59,130,246,0.18)"};pointer-events:none;animation:mapPulseRing 2.4s infinite;"></div><div style="background:linear-gradient(135deg,#18181b,#27272a);border:2.5px solid ${bc};border-radius:22px;padding:6px 13px;color:#fff;box-shadow:0 12px 28px rgba(0,0,0,0.4);display:flex;align-items:center;gap:8px;white-space:nowrap;"><div style="width:30px;height:30px;border-radius:50%;background:${gr};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;color:#fff;">${count}</div><div><div style="font-weight:800;font-size:11px;color:#fff;">${hub.shortName}</div><div style="font-size:9.5px;font-weight:600;color:${sc};">${sub}</div></div></div></div>`, iconSize:[170,50], iconAnchor:[85,25], popupAnchor:[0,-26] });
}

function MapResizer() {
  const map=useMap();
  useEffect(()=>{const t=setTimeout(()=>map.invalidateSize(),200);return()=>clearTimeout(t);},[map]);
  return null;
}

function MapController({targetCenter,targetZoom}) {
  const map=useMap();
  useEffect(()=>{ if(targetCenter?.length===2) map.flyTo(targetCenter,targetZoom||13,{duration:1.2,easeLinearity:0.25}); },[targetCenter,targetZoom,map]);
  return null;
}

export default function LiveFoodRescueMap({role="RECIPIENT",user,listings=[],requests=[],metrics={},onOpenDetails,onRequestPickup,onAddListing,onNavigateTab}) {
  const [mapTargetCenter,setMapTargetCenter]=useState(DEFAULT_CENTER);
  const [mapTargetZoom,setMapTargetZoom]=useState(DEFAULT_ZOOM);
  const [userLocation,setUserLocation]=useState(null);
  const [locatingUser,setLocatingUser]=useState(false);
  const [locationToast,setLocationToast]=useState("");
  const [selectedHub,setSelectedHub]=useState(null);
  const [searchQuery,setSearchQuery]=useState("");
  const [selectedRadius,setSelectedRadius]=useState("ALL");
  const [selectedDietary,setSelectedDietary]=useState("ALL");
  const [selectedCategory,setSelectedCategory]=useState("ALL");
  const [filterDrawerOpen,setFilterDrawerOpen]=useState(false);
  const [listDrawerOpen,setListDrawerOpen]=useState(true);
  const [layerFood,setLayerFood]=useState(true);
  const [layerDemand,setLayerDemand]=useState(true);
  const [layerPartners,setLayerPartners]=useState(true);
  const [layerClusters,setLayerClusters]=useState(true);

  const hubAggregates=useMemo(()=>PRIMARY_HUBS.map(hub=>{
    const[hl,hln]=hub.center;
    const hl2=listings.filter(l=>{if(l.status!=="AVAILABLE"||(l.available_servings??l.quantity_servings)<=0)return false;return calcDist(hl,hln,l.latitude,l.longitude)<=hub.radiusKm;});
    const hr=requests.filter(r=>r.status!=="COLLECTED"&&r.status!=="CANCELLED");
    const hp=PARTNER_HUBS.filter(p=>calcDist(hl,hln,p.lat,p.lng)<=hub.radiusKm);
    const ts=hl2.reduce((s,i)=>s+Number(i.available_servings??i.quantity_servings??0),0);
    return{...hub,availableCount:hl2.length,totalServings:ts,activeRequestsCount:hr.length,partnersCount:hp.length,listings:hl2,partners:hp};
  }),[listings,requests]);

  const filteredListings=useMemo(()=>listings.filter(item=>{
    if(item.status!=="AVAILABLE")return false;
    if((item.available_servings??item.quantity_servings??0)<=0)return false;
    const isVeg=item.is_veg!==false&&item.dietary_type!=="NON_VEGETARIAN";
    if(selectedDietary==="VEG"&&!isVeg)return false;
    if(selectedDietary==="NON_VEG"&&isVeg)return false;
    if(selectedCategory!=="ALL"&&item.food_category!==selectedCategory)return false;
    if(selectedRadius!=="ALL"){const mx=parseFloat(selectedRadius);const[rl,rln]=userLocation||DEFAULT_CENTER;if(calcDist(rl,rln,item.latitude,item.longitude)>mx)return false;}
    if(searchQuery.trim()){const q=searchQuery.toLowerCase();if(![(item.food_title||""),(item.donor_name||""),(item.pickup_address||""),(item.food_category||"")].some(s=>s.toLowerCase().includes(q)))return false;}
    if(selectedHub&&calcDist(selectedHub.center[0],selectedHub.center[1],item.latitude,item.longitude)>selectedHub.radiusKm)return false;
    return true;
  }),[listings,selectedDietary,selectedCategory,selectedRadius,searchQuery,userLocation,selectedHub]);

  const activeRequests=useMemo(()=>requests.filter(r=>["PENDING","APPROVED","READY_FOR_PICKUP"].includes(r.status)),[requests]);
  const totalServings=useMemo(()=>filteredListings.reduce((s,i)=>s+Number(i.available_servings??i.quantity_servings??0),0),[filteredListings]);

  const handleLocateMe=useCallback(()=>{
    if(!navigator.geolocation){setLocationToast("Geolocation not supported.");setTimeout(()=>setLocationToast(""),4000);return;}
    setLocatingUser(true);
    navigator.geolocation.getCurrentPosition(
      pos=>{const c=[pos.coords.latitude,pos.coords.longitude];setUserLocation(c);setMapTargetCenter(c);setMapTargetZoom(14);setLocatingUser(false);setLocationToast("Centered to your GPS location!");setTimeout(()=>setLocationToast(""),3500);},
      ()=>{setLocatingUser(false);setLocationToast("Location denied. Using central Delhi NCR view.");setTimeout(()=>setLocationToast(""),4000);},
      {timeout:10000,enableHighAccuracy:true}
    );
  },[]);

  const handleResetView=()=>{setSelectedHub(null);setSearchQuery("");setSelectedRadius("ALL");setSelectedDietary("ALL");setSelectedCategory("ALL");setMapTargetCenter(DEFAULT_CENTER);setMapTargetZoom(DEFAULT_ZOOM);};
  const handleSelectListing=item=>{if(item.latitude&&item.longitude){setMapTargetCenter([item.latitude,item.longitude]);setMapTargetZoom(15);}};
  const handleClusterClick=hub=>{setSelectedHub(hub);setMapTargetCenter(hub.center);setMapTargetZoom(14);};

  return (
    <div className="space-y-4 pb-12">

      {/* Header */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-zinc-200/90 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider uppercase bg-orange-100 text-[#FF5722] border border-orange-200">Live Geospatial Dispatch</span>
            <span className="flex items-center space-x-1 text-emerald-600 text-xs font-bold"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /><span>Real-Time Sync</span></span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-zinc-900 tracking-tight mt-1">Live Food Rescue <span className="text-[#FF5722]">Map</span></h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">Discover surplus food, track shelter demand, and coordinate rapid pickups across Delhi NCR.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="px-3.5 py-2 rounded-2xl bg-orange-50/70 border border-orange-100 flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#FF5722] text-white flex items-center justify-center shadow-sm"><Utensils className="w-4 h-4" /></div>
            <div><div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Available Meals</div><div className="text-sm font-black text-zinc-900">{totalServings} Servings</div></div>
          </div>
          <div className="px-3.5 py-2 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm"><HeartHandshake className="w-4 h-4" /></div>
            <div><div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Active Requests</div><div className="text-sm font-black text-zinc-900">{activeRequests.length} Shelters</div></div>
          </div>
          {role==="SURPLUS_PARTNER"&&onAddListing&&<button onClick={onAddListing} className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#FF5722] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-orange-500/20 flex items-center space-x-2 transition-all ml-auto"><Plus className="w-4 h-4" /><span>Add Surplus Listing</span></button>}
          {role==="RECIPIENT"&&onNavigateTab&&<button onClick={()=>onNavigateTab("browse")} className="px-4 py-2.5 rounded-2xl bg-zinc-900 hover:bg-black text-white font-bold text-xs sm:text-sm shadow-sm flex items-center space-x-2 transition-all ml-auto"><Compass className="w-4 h-4 text-[#FF5722]" /><span>Browse Grid View</span></button>}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl p-4 border border-zinc-200/90 shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input type="text" value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} placeholder="Search food, kitchen, area (e.g. Dwarka, Taj, Dal Makhani)..." className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-zinc-50 border border-zinc-200 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#FF5722] focus:border-transparent transition-all" />
            {searchQuery&&<button onClick={()=>setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"><X className="w-4 h-4" /></button>}
          </div>
          <div className="flex items-center space-x-1.5 flex-wrap gap-1">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mr-1 hidden sm:inline">Diet:</span>
            {[{id:"ALL",label:"All"},{id:"VEG",label:"🟢 Veg",cls:"border-emerald-300 text-emerald-700 bg-emerald-50"},{id:"NON_VEG",label:"🔺 Non-Veg",cls:"border-red-300 text-red-700 bg-red-50"}].map(d=>(
              <button key={d.id} onClick={()=>setSelectedDietary(d.id)} className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${selectedDietary===d.id?(d.cls||"bg-zinc-900 text-white border-zinc-900"):"bg-zinc-50 hover:bg-zinc-100 text-zinc-600 border-zinc-200"}`}>{d.label}</button>
            ))}
          </div>
          <div className="flex items-center space-x-1.5 flex-wrap gap-1">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mr-1 hidden sm:inline">Radius:</span>
            {[{id:"ALL",label:"All NCR"},{id:"3",label:"< 3 km"},{id:"5",label:"< 5 km"},{id:"10",label:"< 10 km"}].map(r=>(
              <button key={r.id} onClick={()=>setSelectedRadius(r.id)} className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${selectedRadius===r.id?"bg-[#FF5722] text-white border-[#FF5722] shadow-sm":"bg-zinc-50 hover:bg-zinc-100 text-zinc-600 border-zinc-200"}`}>{r.label}</button>
            ))}
          </div>
          <button onClick={()=>setFilterDrawerOpen(!filterDrawerOpen)} className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 border transition-all ${filterDrawerOpen?"bg-zinc-900 text-white border-zinc-900":"bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border-zinc-200"}`}>
            <Layers className="w-3.5 h-3.5" /><span>Layers</span>{filterDrawerOpen?<ChevronUp className="w-3.5 h-3.5" />:<ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
        {filterDrawerOpen&&(
          <div className="pt-3 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-zinc-400 uppercase text-[10px] tracking-wider">Category:</span>
              <select value={selectedCategory} onChange={e=>setSelectedCategory(e.target.value)} className="px-3 py-1.5 rounded-xl bg-zinc-50 border border-zinc-200 font-bold text-xs text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#FF5722]">
                <option value="ALL">All Categories</option>
                <option value="COOKED_MEALS">Cooked Meals</option>
                <option value="BAKERY">Bakery & Bread</option>
                <option value="DAIRY">Dairy & Paneer</option>
                <option value="RAW_PRODUCE">Raw Produce</option>
                <option value="PACKAGED">Packaged Dry Goods</option>
              </select>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {[{state:layerFood,setter:setLayerFood,label:"Food ("+filteredListings.length+")"},{state:layerDemand,setter:setLayerDemand,label:"Demand ("+activeRequests.length+")"},{state:layerPartners,setter:setLayerPartners,label:"Partners"},{state:layerClusters,setter:setLayerClusters,label:"Area Clusters"}].map((l,i)=>(
                <label key={i} className="flex items-center space-x-1.5 cursor-pointer select-none">
                  <input type="checkbox" checked={l.state} onChange={e=>l.setter(e.target.checked)} className="rounded" />
                  <span className="font-semibold text-zinc-700">{l.label}</span>
                </label>
              ))}
            </div>
            <button onClick={handleResetView} className="text-[#FF5722] hover:text-orange-700 font-bold flex items-center space-x-1 ml-auto text-xs"><RotateCcw className="w-3.5 h-3.5" /><span>Reset Filters</span></button>
          </div>
        )}
      </div>

      {/* Toast */}
      {locationToast&&(
        <div className="p-3 rounded-2xl bg-zinc-900 text-white text-xs font-semibold flex items-center justify-between shadow-lg border border-zinc-700">
          <div className="flex items-center space-x-2"><Compass className="w-4 h-4 text-[#FF5722]" /><span>{locationToast}</span></div>
          <button onClick={()=>setLocationToast("")} className="text-zinc-400 hover:text-white"><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* Map Canvas */}
      <div className="relative w-full rounded-3xl overflow-hidden border border-zinc-200/90 shadow-lg bg-zinc-100" style={{height:"640px"}}>
        <div className="absolute top-4 right-4 z-20 flex flex-col space-y-2">
          <button onClick={handleLocateMe} disabled={locatingUser} className="w-10 h-10 rounded-2xl bg-white hover:bg-zinc-50 border border-zinc-200 shadow-md flex items-center justify-center hover:scale-105 active:scale-95" aria-label="Find my location"><Navigation className={`w-4 h-4 text-[#FF5722] ${locatingUser?"animate-spin":""}`} /></button>
          <button onClick={handleResetView} className="w-10 h-10 rounded-2xl bg-white hover:bg-zinc-50 border border-zinc-200 shadow-md flex items-center justify-center hover:scale-105 active:scale-95" aria-label="Reset map"><RotateCcw className="w-4 h-4 text-zinc-600" /></button>
          <button onClick={()=>setListDrawerOpen(!listDrawerOpen)} className="w-10 h-10 rounded-2xl bg-white hover:bg-zinc-50 border border-zinc-200 shadow-md flex items-center justify-center hover:scale-105 active:scale-95" aria-label="Toggle listings"><Eye className="w-4 h-4 text-indigo-600" /></button>
        </div>

        <div className="absolute bottom-4 left-4 z-20 hidden md:flex items-center space-x-3 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-zinc-200/90 shadow-md text-[11px] text-zinc-700">
          <div className="flex items-center space-x-1.5 font-bold"><span className="w-3 h-3 rounded-full bg-emerald-500 border border-white" /><span>Veg Food</span></div>
          <div className="flex items-center space-x-1.5 font-bold"><span className="w-3 h-3 rounded-full bg-red-500 border border-white" /><span>Non-Veg</span></div>
          <div className="flex items-center space-x-1.5 font-bold"><span className="w-3 h-3 rounded-full bg-[#FF5722] border border-white" /><span>Partner Hub</span></div>
          <div className="flex items-center space-x-1.5 font-bold"><span className="w-3 h-3 rounded-full bg-indigo-600 border border-white" /><span>Shelter Request</span></div>
          <div className="flex items-center space-x-1.5 font-bold"><span className="w-3 h-3 rounded-full bg-zinc-900 border border-[#FF5722]" /><span>Area Cluster</span></div>
        </div>

        <MapContainer center={DEFAULT_CENTER} zoom={DEFAULT_ZOOM} scrollWheelZoom={true} style={{height:"100%",width:"100%"}}>
          <MapResizer />
          <MapController targetCenter={mapTargetCenter} targetZoom={mapTargetZoom} />
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" maxZoom={19} />

          {layerFood&&filteredListings.map(item=>{
            const isVeg=item.is_veg!==false&&item.dietary_type!=="NON_VEGETARIAN";
            const servings=item.available_servings??item.quantity_servings??0;
            return (
              <Marker key={"food-"+item.id} position={[item.latitude||28.61,item.longitude||77.038]} icon={createFoodIcon(item)}>
                <Popup>
                  <div className="w-64 p-3 space-y-2.5">
                    <div className="relative h-28 rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200">
                      <img src={item.image_url||"https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=400&auto=format&fit=crop"} alt={item.food_title} className="w-full h-full object-cover" />
                      <span className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-extrabold shadow-sm ${isVeg?"bg-emerald-600 text-white":"bg-red-600 text-white"}`}>{isVeg?"🟢 Veg":"🔺 Non-Veg"}</span>
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/75 text-white font-bold text-[10px]">{servings} Servings</span>
                    </div>
                    <div>
                      <h4 className="font-display font-extrabold text-sm text-zinc-900 leading-snug line-clamp-1">{item.food_title}</h4>
                      <p className="text-[11px] text-zinc-500 flex items-center space-x-1 mt-0.5"><Building2 className="w-3 h-3 text-[#FF5722]" /><span className="font-semibold">{item.donor_name}</span><span className="text-amber-500 font-bold">★ {item.donor_rating||"4.9"}</span></p>
                    </div>
                    <div className="p-2 rounded-xl bg-zinc-50 border border-zinc-200/80 text-[10px] text-zinc-600 space-y-1">
                      <div className="flex items-center space-x-1"><Clock className="w-3 h-3 text-zinc-400" /><span>Window: <strong className="text-zinc-800">{item.pickup_window||"Today"}</strong></span></div>
                      <div className="flex items-center space-x-1 truncate"><MapPin className="w-3 h-3 text-[#FF5722] shrink-0" /><span className="truncate">{item.pickup_address}</span></div>
                    </div>
                    <div className="pt-1 flex items-center space-x-2">
                      <button onClick={()=>onOpenDetails&&onOpenDetails(item)} className="flex-1 py-1.5 px-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-bold text-xs text-center">View Details</button>
                      {role==="RECIPIENT"&&onRequestPickup&&<button onClick={()=>onRequestPickup(item)} className="flex-1 py-1.5 px-2 rounded-xl bg-[#FF5722] hover:bg-orange-600 text-white font-bold text-xs shadow-sm text-center">Request Pickup</button>}
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}

          {layerPartners&&PARTNER_HUBS.map(p=>(
            <Marker key={"partner-"+p.id} position={[p.lat,p.lng]} icon={createPartnerIcon()}>
              <Popup>
                <div className="w-60 p-3 space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-xl bg-orange-100 text-[#FF5722] flex items-center justify-center text-xs">🏢</div>
                    <div className="flex-1 min-w-0"><h4 className="font-display font-extrabold text-xs text-zinc-900 truncate">{p.name}</h4><div className="text-[10px] text-emerald-600 font-bold flex items-center space-x-1"><ShieldCheck className="w-3 h-3" /><span>Verified Kitchen</span></div></div>
                  </div>
                  <div className="p-2 rounded-xl bg-orange-50/70 border border-orange-100 text-[10px] space-y-1">
                    <div className="flex justify-between"><span className="text-zinc-500">Trust Score:</span><span className="font-extrabold text-zinc-900">★ {p.rating} ({p.reviewsCount} reviews)</span></div>
                    <div className="flex justify-between"><span className="text-zinc-500">Total Rescued:</span><span className="font-extrabold text-[#FF5722]">{p.totalRescuedKg} kg</span></div>
                  </div>
                  <div className="text-[10px] text-zinc-500 flex items-start space-x-1"><MapPin className="w-3 h-3 text-zinc-400 shrink-0 mt-0.5" /><span className="line-clamp-2">{p.address}</span></div>
                  <button onClick={()=>setSearchQuery(p.name)} className="w-full py-1.5 rounded-xl bg-zinc-900 hover:bg-black text-white font-bold text-xs text-center">Filter Food from This Kitchen</button>
                </div>
              </Popup>
            </Marker>
          ))}

          {layerDemand&&activeRequests.map((req,idx)=>{
            const pseudoLat=28.5950+idx*0.015,pseudoLng=77.0650+idx*0.020;
            return(
              <Marker key={"demand-"+(req.id||idx)} position={[pseudoLat,pseudoLng]} icon={createDemandIcon(req)}>
                <Popup>
                  <div className="w-60 p-3 space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs">🤝</div>
                      <div><h4 className="font-display font-extrabold text-xs text-zinc-900">Authorized Relief Shelter</h4><span className="text-[10px] font-bold text-indigo-600 uppercase">{req.status==="APPROVED"?"Pickup Confirmed":"Demand Pending"}</span></div>
                    </div>
                    <div className="p-2 rounded-xl bg-indigo-50/70 border border-indigo-100 text-[10px] space-y-1">
                      <div className="flex justify-between"><span className="text-zinc-500">Requested Servings:</span><span className="font-extrabold text-zinc-900">{req.requested_servings||60} Servings</span></div>
                      <div className="flex justify-between"><span className="text-zinc-500">Food Item:</span><span className="font-semibold text-zinc-800 truncate">{req.food_title}</span></div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-zinc-50 text-[9.5px] text-zinc-500 flex items-center space-x-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" /><span>Privacy protected: Approximate sector zone only.</span></div>
                  </div>
                </Popup>
              </Marker>
            );
          })}

          {layerClusters&&hubAggregates.map(hub=>(
            <Marker key={"cluster-"+hub.id} position={hub.center} icon={createClusterIcon(hub,{availableCount:hub.availableCount,totalServings:hub.totalServings,activeRequestsCount:hub.activeRequestsCount})} eventHandlers={{click:()=>handleClusterClick(hub)}}>
              <Tooltip direction="top" offset={[0,-28]} opacity={0.97}>
                <div className="text-xs font-bold text-zinc-900 p-1"><div>{hub.name}</div><div className="text-[10px] font-normal text-zinc-600">{hub.availableCount} listings · {hub.activeRequestsCount} shelter requests</div><div className="text-[9.5px] text-[#FF5722] font-bold mt-0.5">Click to view Area Summary</div></div>
              </Tooltip>
            </Marker>
          ))}

          {userLocation&&(
            <Marker position={userLocation} icon={L.divIcon({className:"",html:`<div style="position:relative;"><div style="position:absolute;width:32px;height:32px;border-radius:50%;background:rgba(37,99,235,0.3);animation:mapPulseRing 2.4s infinite;"></div><div style="position:absolute;top:8px;left:8px;width:16px;height:16px;border-radius:50%;background:#2563eb;border:3px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,0.3);"></div></div>`,iconSize:[32,32],iconAnchor:[16,16]})}>
              <Popup><div className="p-2 text-xs font-bold text-zinc-900">Your Current Location</div></Popup>
            </Marker>
          )}
        </MapContainer>

        {/* Nearby Listings Drawer */}
        {listDrawerOpen&&(
          <div className="absolute top-4 right-16 z-20 w-80 bg-white/95 backdrop-blur-md rounded-3xl border border-zinc-200/90 shadow-2xl flex flex-col overflow-hidden" style={{maxHeight:"calc(100% - 32px)"}}>
            <div className="p-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/70 shrink-0">
              <div><h3 className="font-display font-extrabold text-sm text-zinc-900 flex items-center space-x-1.5"><Utensils className="w-4 h-4 text-[#FF5722]" /><span>Nearby Surplus</span></h3><p className="text-[11px] text-zinc-500">{filteredListings.length} listing{filteredListings.length!==1?"s":""} in view</p></div>
              <button onClick={()=>setListDrawerOpen(false)} className="p-1.5 text-zinc-400 hover:text-zinc-700 rounded-xl hover:bg-zinc-200/60" aria-label="Close"><X className="w-4 h-4" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
              {filteredListings.length===0?(
                <div className="p-8 text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#FF5722] flex items-center justify-center mx-auto"><Utensils className="w-6 h-6" /></div>
                  <h4 className="font-bold text-xs text-zinc-800">No food matches current filters</h4>
                  <p className="text-[11px] text-zinc-500">Clear the radius or dietary filter to see more listings.</p>
                  <button onClick={handleResetView} className="mt-2 px-3 py-1.5 rounded-xl bg-zinc-900 text-white font-bold text-xs hover:bg-black transition-all">Reset Filters</button>
                </div>
              ):filteredListings.map(listing=>{
                const isVeg=listing.is_veg!==false&&listing.dietary_type!=="NON_VEGETARIAN";
                const servings=listing.available_servings??listing.quantity_servings??0;
                return(
                  <div key={listing.id} className="p-3 rounded-2xl bg-white border border-zinc-200/90 hover:border-orange-300 hover:shadow-md transition-all space-y-2">
                    <div className="flex items-start space-x-2.5">
                      <img src={listing.image_url||"https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=200&auto=format&fit=crop"} alt={listing.food_title} className="w-14 h-14 rounded-xl object-cover shrink-0 border border-zinc-100" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between"><span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold border ${isVeg?"bg-emerald-50 text-emerald-700 border-emerald-200":"bg-red-50 text-red-700 border-red-200"}`}>{isVeg?"🟢 Veg":"🔺 Non-Veg"}</span><span className="text-[10px] font-bold text-[#FF5722]">{servings} Servings</span></div>
                        <h4 className="font-display font-extrabold text-xs text-zinc-900 truncate mt-1">{listing.food_title}</h4>
                        <p className="text-[10px] text-zinc-500 truncate">{listing.donor_name} · ★ {listing.donor_rating||"4.9"}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-zinc-100 text-[10px]">
                      <span className="text-zinc-500 flex items-center space-x-1 truncate max-w-[150px]"><MapPin className="w-3 h-3 text-[#FF5722] shrink-0" /><span className="truncate">{listing.pickup_address}</span></span>
                      <div className="flex items-center space-x-1">
                        <button onClick={()=>handleSelectListing(listing)} className="px-2 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold" title="Focus on map"><MapPin className="w-3 h-3" /></button>
                        <button onClick={()=>onOpenDetails&&onOpenDetails(listing)} className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-black text-white font-bold">Details</button>
                        {role==="RECIPIENT"&&onRequestPickup&&<button onClick={()=>onRequestPickup(listing)} className="px-2.5 py-1 rounded-lg bg-[#FF5722] hover:bg-orange-600 text-white font-bold shadow-sm">Request</button>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Area Summary Panel */}
        {selectedHub&&(
          <div className="absolute bottom-4 left-4 z-30 max-w-sm bg-white rounded-3xl p-5 border-2 border-orange-200 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF5722] to-amber-500 text-white flex items-center justify-center text-sm shadow-md">📍</div>
                <div><div className="flex items-center space-x-1.5"><span className="px-2 py-0.5 rounded-full bg-orange-100 text-[#FF5722] text-[9.5px] font-extrabold uppercase">{selectedHub.zoneCode}</span><span className="text-[10px] text-zinc-500 font-semibold">{selectedHub.radiusKm} km zone</span></div><h3 className="font-display font-black text-sm text-zinc-900 leading-tight mt-0.5">{selectedHub.name}</h3></div>
              </div>
              <button onClick={()=>setSelectedHub(null)} className="p-1.5 text-zinc-400 hover:text-zinc-700 rounded-xl hover:bg-zinc-100"><X className="w-4 h-4" /></button>
            </div>
            <p className="text-xs text-zinc-600 line-clamp-2">{selectedHub.description}</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-2xl bg-orange-50/80 border border-orange-100"><div className="text-xs font-black text-zinc-900">{selectedHub.totalServings}</div><div className="text-[9.5px] font-bold uppercase text-zinc-500 mt-0.5">Meals Avail.</div></div>
              <div className="p-2.5 rounded-2xl bg-indigo-50/80 border border-indigo-100"><div className="text-xs font-black text-zinc-900">{selectedHub.activeRequestsCount}</div><div className="text-[9.5px] font-bold uppercase text-zinc-500 mt-0.5">Shelter Req.</div></div>
              <div className="p-2.5 rounded-2xl bg-emerald-50/80 border border-emerald-100"><div className="text-xs font-black text-zinc-900">{selectedHub.partnersCount}</div><div className="text-[9.5px] font-bold uppercase text-zinc-500 mt-0.5">Kitchens</div></div>
            </div>
            <div className="space-y-1"><div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Key Landmarks:</div><div className="flex flex-wrap gap-1.5">{selectedHub.landmarks.map((m,i)=><span key={i} className="px-2 py-0.5 rounded-lg bg-zinc-100 text-zinc-700 text-[10px] font-semibold">{m}</span>)}</div></div>
            <div className="pt-2 flex items-center space-x-2">
              <button onClick={()=>setListDrawerOpen(true)} className="flex-1 py-2.5 px-3 rounded-2xl bg-[#FF5722] hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 transition-all text-center flex items-center justify-center space-x-1.5"><span>Explore Food in this Area</span><ChevronRight className="w-3.5 h-3.5" /></button>
              <button onClick={handleResetView} className="py-2.5 px-3 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold text-xs transition-all">Reset</button>
            </div>
          </div>
        )}
      </div>

      {/* NCR Hubs Overview Grid */}
      <div className="bg-white rounded-3xl p-5 border border-zinc-200/90 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div><h3 className="font-display font-extrabold text-base text-zinc-900">Delhi NCR Rescue Hubs Overview</h3><p className="text-xs text-zinc-500">Click any hub to focus map view and load area details.</p></div>
          <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600">{PRIMARY_HUBS.length} Verified Zones</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {hubAggregates.map(hub=>(
            <div key={hub.id} onClick={()=>handleClusterClick(hub)} className={`p-4 rounded-2xl border transition-all cursor-pointer text-left space-y-2 ${selectedHub?.id===hub.id?"bg-orange-50/80 border-[#FF5722] shadow-md ring-2 ring-orange-200":"bg-zinc-50/70 hover:bg-white border-zinc-200/80 hover:border-orange-200 hover:shadow-sm"}`}>
              <div className="flex items-center justify-between"><span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-white border border-zinc-200 text-zinc-700">{hub.zoneCode}</span><span className="text-xs font-black text-[#FF5722]">{hub.totalServings} <span className="text-[10px] text-zinc-400 font-normal">meals</span></span></div>
              <div><h4 className="font-display font-bold text-xs text-zinc-900 truncate">{hub.shortName}</h4><div className="text-[10px] text-zinc-500 flex items-center justify-between mt-1"><span>{hub.availableCount} listings</span><span>{hub.activeRequestsCount} requests</span><span>{hub.partnersCount} partners</span></div></div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
