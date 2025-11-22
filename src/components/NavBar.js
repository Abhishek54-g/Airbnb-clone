import React from "react";
import { useState, useEffect } from "react";
import logo from "../assest/logo.png"
import air from "./NavBar.module.css"
import { IoGlobe, IoMenu, IoSearch } from "react-icons/io5";
import Datepicker from "react-tailwindcss-datepicker";
import { FaMapMarkerAlt,} from "react-icons/fa";
import { FaHouse } from "react-icons/fa6";
import { GiAirBalloon } from "react-icons/gi";
import { FaConciergeBell } from "react-icons/fa";

function Navbar() {
    const [openmenu, setOpenMenu] = useState(null) // for all opening menues
    const [activeTab, setActiveTab] = useState("language")
    const [translateOn, setTranslateOn] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false) // for open to login module
    const toggleMenu = () => {
        setOpenMenu(!openmenu)
    }
    //Menu open krne ke liye
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const toggleLogin = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const [selectedLanguage, setSelectedLang] = useState("") // language and currnecy
    const [selectedCurrency, setSelectedCurren] = useState("")

    useEffect(() => {
        const closeOnEscape = (e) => {
            if (e.key === "Escape") setOpenMenu(false);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [])

    // for wait to select currency and language

    const handleDone = () => {
        if (activeTab === 'language' && !selectedLanguage) {
            return
        }
        if (activeTab === 'currency' && !selectedCurrency) {
            return
        }
        setOpenMenu(false)

    }

    // for open login module
    const handleLoginLogic = () => {
        setShowLoginModal(true)
    }
    const closeModal = () => setShowLoginModal(false)

    // For using search bar
    const [activeBox, setActiveBox] = useState(null);
    const [location, setLocation] = useState("");
    const [dateValue, setDateValue] = useState(null);
    const [guests, setGuests] = useState({ adults: 0, children: 0, infants: 0 });

    const suggestions = [
        { name: "Nearby", icon: <FaMapMarkerAlt className="text-gray-500" /> },
        { name: "Bangalore", icon: <FaMapMarkerAlt className="text-gray-500" /> },
        { name: "Delhi", icon: <FaMapMarkerAlt className="text-gray-500" /> },
    ];

    const handleGuestChange = (type, change) => {
        setGuests((prev) => ({
            ...prev,
            [type]: Math.max(0, prev[type] + change),
        }));
    };

    return (
        <div className={`container w-full h-[fit content] mx-auto `}>
            <div className={`flex flex-col items-center my-2 gap-3 md:justify-between md:flex-row lg:${air.nav}`}>
                <div >
                    <img src={logo} className={`w-full ${air.img}`} alt="logo" />
                </div>

                <div className=" columns-3 flex justify-around mb-3 md:m-0 gap-5">
                    <div className="col-1 relative flex items-center gap-3 " >
                    <FaHouse size={28} />
                        Home
                        {/* <IoMdArrowDropdown/>s */}

                    </div>
                    <div className="col-2 relative flex items-center gap-3 ">
                        <GiAirBalloon size={28}/>
                        Expireance
                    </div>
                    <div className="col-3 relative flex items-center gap-3 ">
                        <FaConciergeBell size={28}/>
                        Service
                    </div>
                </div>

                <div className="flex items-center justify-center relative">
                    <div className="p-3 mr-2 bg-stone-200 rounded-full relative hover:bg-stone-400" onClick={() => toggleMenu("home")}>
                        <IoGlobe size={20}
                            className=""
                        />
                        {openmenu && (
                            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
                                {/* Modal */}
                                <div className="bg-white w-[90%] md:w-[750px] max-h-[80vh] rounded-2xl shadow-2xl overflow-y-auto animate-slideUp">
                                    {/* Header Tabs */}
                                    <div className="flex border-b border-gray-300 sticky top-0 bg-white z-10">
                                        <button
                                            onClick={() => setActiveTab("language")}
                                            className={`flex-1 py-4 text-sm font-semibold ${activeTab === "language"
                                                ? "border-b-2 border-yellow-400 text-black transition-all duration-300"
                                                : "border-b-2 border-transparent text-gray-400"
                                                }`}
                                        >
                                            Language and region
                                        </button>
                                        <button
                                            onClick={() => setActiveTab("currency")}
                                            className={`flex-1 py-4 text-sm font-semibold ${activeTab === "currency"
                                                ? "border-b-2 border-yellow-400 text-black transition-all duration-300"
                                                : "border-b-2 border-transparent text-gray-400"
                                                }`}
                                        >
                                            Currency
                                        </button>


                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        {activeTab === "language" ? (
                                            <>
                                                {/* Translation Toggle */}
                                                <div className="flex items-center justify-between border border-gray-200 rounded-xl p-3 mb-5">
                                                    <div>
                                                        <h3 className="font-semibold text-gray-800 text-sm flex items-center gap-1">
                                                            Translation
                                                        </h3>
                                                        <p className="text-xs text-gray-500">
                                                            Automatically translate descriptions and reviews to English.
                                                        </p>
                                                    </div>
                                                    <div
                                                        onClick={() => setTranslateOn(!translateOn)}
                                                        className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer transition ${translateOn ? "bg-green-500" : "bg-gray-300"
                                                            }`}
                                                    >
                                                        <div
                                                            className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${translateOn ? "translate-x-5" : "translate-x-0"
                                                                }`}
                                                        ></div>
                                                    </div>
                                                </div>

                                                {/* Suggested Languages */}
                                                <div>
                                                    <h3 className="font-semibold text-gray-800 text-sm mb-3">
                                                        Suggested languages and regions
                                                    </h3>
                                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 text-sm">
                                                        <div>
                                                            <p className="font-medium">English</p>
                                                            <p className="text-gray-500 text-xs">United States</p>
                                                        </div>
                                                        <div>
                                                            <p className="font-medium">English</p>
                                                            <p className="text-gray-500 text-xs">United Kingdom</p>
                                                        </div>
                                                        <div>
                                                            <p className="font-medium">हिन्दी</p>
                                                            <p className="text-gray-500 text-xs">भारत</p>
                                                        </div>
                                                        <div>
                                                            <p className="font-medium">Русский</p>
                                                            <p className="text-gray-500 text-xs">Россия</p>
                                                        </div>
                                                        <div>
                                                            <p className="font-medium">ಕನ್ನಡ</p>
                                                            <p className="text-gray-500 text-xs">ಭಾರತ</p>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Choose Language & Region */}
                                                <div className="mt-6">
                                                    <h3 className="font-semibold text-gray-800 text-sm mb-3">
                                                        Choose a language and region
                                                    </h3>
                                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                                                        {[
                                                            ["English", "India"],
                                                            ["Azərbaycanca", "Azərbaycan"],
                                                            ["Bahasa Indonesia", "Indonesia"],
                                                            ["Bosanski", "Bosna i Hercegovina"],
                                                            ["Català", "Espanya"],
                                                        ].map(([lang, region]) => (
                                                            <div
                                                                key={lang}
                                                                onClick={() => setSelectedLang(lang)}
                                                                className={`border rounded-xl p-2 cursor-pointer hover:border-black transition ${selectedLanguage === lang ? "border-black bg-yellow-50" : "border-gray-300 hover:border-black"}`}
                                                            >
                                                                <p className="font-medium">{lang}</p>
                                                                <p className="text-gray-500 text-xs">{region}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <h3 className="font-semibold text-gray-800 text-sm mb-4">
                                                    Choose a currency
                                                </h3>
                                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                                                    {[
                                                        ["INR", "₹ Indian Rupee"],
                                                        ["USD", "$ US Dollar"],
                                                        ["EUR", "€ Euro"],
                                                        ["GBP", "£ Pound Sterling"],
                                                        ["JPY", "¥ Japanese Yen"],
                                                    ].map(([code, name]) => (
                                                        <div
                                                            key={code}
                                                            onClick={() => setSelectedCurren(code)}
                                                            className={`border rounded-xl p-2 cursor-pointer hover:border-black transition      ${selectedCurrency === code ? "border-black bg-yellow-50" : "border-gray-300 hover:border-black"}`}
                                                        >
                                                            <p className="font-medium">{code}</p>
                                                            <p className="text-gray-500 text-xs">{name}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    {/* Footer Close Button */}
                                    <div className="flex justify-end p-4 border-t border-gray-200">
                                        <button
                                            onClick={handleDone}
                                            className={`px-4 py-2 rounded-lg text-sm ${(activeTab === "language" && !selectedLanguage) ||
                                                (activeTab === "currency" && !selectedCurrency)
                                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                                : "bg-black text-white hover:bg-gray-800"
                                                }`}
                                        >
                                            Done
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>



                    <div className="p-3 mx-2 bg-stone-200 rounded-full relative hover:bg-stone-400">
                        <IoMenu size={20}
                            onClick={toggleLogin}
                        />

                        {/* Dropdown List */}
                        {isMenuOpen && (
                            <div
                                className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-lg border border-gray-200 z-20"
                            >
                                <ul className="flex flex-col py-2">
                                    <li

                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                    >
                                        Help Center
                                    </li>
                                    <li

                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                    >
                                        Become a Host
                                    </li>
                                    <li

                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                    >
                                        Refer a Host
                                    </li>
                                    <li

                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                    >
                                        Find a Cohost
                                    </li>
                                    <hr className="my-2" />
                                    <li
                                        onClick={handleLoginLogic}
                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer font-semibold"
                                    >
                                        Login / Sign Up
                                    </li>
                                </ul>
                            </div>
                        )}

                        {/* Overlay Modal for Login */}
                        {showLoginModal && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30">
                                <div className="bg-white rounded-2xl w-96 p-6 relative shadow-xl">
                                    {/* Close Button */}
                                    <button
                                        onClick={closeModal}
                                        className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
                                    >
                                        ✕
                                    </button>

                                    <h2 className="text-2xl font-semibold mb-4 text-center">
                                        Login to your account
                                    </h2>

                                    <form className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-1">
                                                Email or Phone
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Enter your email or phone"
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-1">
                                                Password
                                            </label>
                                            <input
                                                type="password"
                                                placeholder="Enter password"
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
                                            />
                                        </div>

                                        <button
                                            type="button"
                                            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-lg transition"
                                        >
                                            Login
                                        </button>
                                    </form>

                                    <div className="mt-3 text-sm text-center">
                                        <a href="/" className="text-blue-500 hover:underline">
                                            Forgot Password?
                                        </a>
                                        <span className="mx-2 text-gray-400">|</span>
                                        <a href="/" className="text-blue-500 hover:underline">
                                            Create a New Account
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}



                    </div>
                </div>
            </div>

            {/* search box */}

            <div className={` ${air.searchBox}`}>

                <div className="relative" onClick={() => setActiveBox("where")}>
                    <label htmlFor="where">Where</label> <br />
                    <input
                        type="text"
                        name="where"
                        placeholder="Search Destination"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                    {activeBox === "where" && (
                        <div className="absolute bg-white shadow-lg rounded-xl p-3 w-60 mt-2">
                            {suggestions.map((item, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg cursor-pointer"
                                    onClick={() => {
                                        setLocation(item.name);
                                        setActiveBox(null);
                                    }}
                                >
                                    {item.icon}
                                    <span>{item.name}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>


                <div className="relative w-[200px] mx-auto" onClick={() => setActiveBox("checkin")}>
                    <label htmlFor="check">Check In</label> <br />
                    <Datepicker
                        asSingle={true}                // 👈 single-date mode
                        useRange={false}               // 👈 disable range selection
                        value={dateValue}
                        onChange={setDateValue}
                        showShortcuts={true}
                        dateFormat={'DD-MM-YYYY'}
                        inputClassName="w-full px-2 py-1 border rounded-lg focus:ring-2 focus:ring-pink-400"
                        placeholder="Select date"
                        toggleClassName=""             // 👈 calendar icon visible
                    />
                </div>

                <div className="relative " onClick={() => setActiveBox("checkin")}>
                    <label htmlFor="check">Check Out</label> <br />
                    <Datepicker
                        value={dateValue}
                        onChange={setDateValue}
                        showShortcuts={true}
                        inputClassName="w-full px-2 py-1 border rounded-lg"
                        placeholder="Add dates"
                        toggleClassName="hidden"
                    />
                </div>


                <div className="relative" onClick={() => setActiveBox("who")}>
                    <label htmlFor="who">Who</label> <br />
                    <input
                        type="text"
                        name="who"
                        placeholder="Add guests"
                        readOnly
                        value={
                            guests.adults + guests.children + guests.infants === 0
                                ? ""
                                : `${guests.adults + guests.children + guests.infants} guests`
                        }

                    />
                    {activeBox === "who" && (
                        <div className="absolute bg-white shadow-lg rounded-xl p-4 w-64 mt-2 z-20">
                            {["adults", "children", "infants"].map((type) => (
                                <div
                                    key={type}
                                    className="flex justify-between items-center py-2 border-b last:border-none"
                                >
                                    <span className="capitalize">{type}</span>
                                    <div className="flex items-center gap-3">
                                        <button
                                            className="border rounded-full w-7 h-7 flex items-center justify-center"
                                            onClick={() => handleGuestChange(type, -1)}
                                        >
                                            -
                                        </button>
                                        <span>{guests[type]}</span>
                                        <button
                                            className="border rounded-full w-7 h-7 flex items-center justify-center"
                                            onClick={() => handleGuestChange(type, 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            ))}
                            <button
                                className="mt-3 bg-pink-500 text-white rounded-lg px-3 py-2 w-full"
                                onClick={() => setActiveBox(null)}
                            >
                                Done
                            </button>
                        </div>
                    )}
                </div>

                <button className="bg-pink-400 hover:bg-pink-500 text-white rounded-full px-5">
                    <IoSearch size={20}/>
                </button>
            </div>
        </div>
    )
}





export default Navbar