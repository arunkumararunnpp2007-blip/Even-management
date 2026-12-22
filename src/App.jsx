
import React from "react";

import {
  LayoutDashboard,
  CalendarDays,
  Heart,
  User,
  Settings,
  LogOut,
  Menu,
  BarChart3,
  Building2
} from "lucide-react";

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink
} from "react-router-dom";

import "./styles.css";

// DASHBOARD PAGE
function Dashboard() {
  return (
    <div>
      <header className="header">
        <div>
          <h2>Dashboard</h2>
          <p>Welcome back, Arunkumar 👋</p>
        </div>
        <button className="menu-button"><Menu /></button>
      </header>

      <section className="stats">
        <div className="stat-card">
          <h3>Total Bookings</h3>
          <h1>24</h1>
          <p>My event bookings</p>
        </div>

        <div className="stat-card">
          <h3>Upcoming Events</h3>
          <h1>08</h1>
          <p>Events coming soon</p>
        </div>

        <div className="stat-card">
          <h3>Favorite Events</h3>
          <h1>12</h1>
          <p>Saved events</p>
        </div>

        <div className="stat-card">
          <h3>Total Spent</h3>
          <h1>₹8,500</h1>
          <p>Booking amount</p>
        </div>
      </section>

      <section className="content-card">
        <h2>Recent Bookings</h2>
        <table>
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Date</th>
              <th>Tickets</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Music Festival</td>
              <td>20 Nov 2026</td>
              <td>2</td>
              <td><span className="success">Confirmed</span></td>
            </tr>
            <tr>
              <td>Tech Conference</td>
              <td>25 Nov 2026</td>
              <td>1</td>
              <td><span className="success">Confirmed</span></td>
            </tr>
            <tr>
              <td>Food Festival</td>
              <td>30 Nov 2026</td>
              <td>3</td>
              <td><span className="pending">Pending</span></td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

// BOOKING HISTORY PAGE
function BookingHistory() {
  return (
    <div>
      <h2>Booking History</h2>
      <p>Here are your previous bookings.</p>

      <section className="content-card">
        <h2>My Bookings</h2>
        <table>
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Date</th>
              <th>Tickets</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Music Festival</td>
              <td>20 Nov 2026</td>
              <td>2</td>
              <td>₹1000</td>
              <td><span className="success">Confirmed</span></td>
            </tr>
            <tr>
              <td>Tech Conference</td>
              <td>25 Nov 2026</td>
              <td>1</td>
              <td>₹500</td>
              <td><span className="success">Confirmed</span></td>
            </tr>
            <tr>
              <td>Food Festival</td>
              <td>30 Nov 2026</td>
              <td>3</td>
              <td>₹1500</td>
              <td><span className="pending">Pending</span></td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

// FAVORITE EVENTS PAGE
function FavoriteEvents() {
  return (
    <div>
      <h2>Favorite Events ❤️</h2>
      <p>Your saved favorite events.</p>

      <section className="content-card">
        <h2>My Favorite Events</h2>
        <table>
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Date</th>
              <th>Location</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Music Festival</td>
              <td>20 Nov 2026</td>
              <td>Chennai</td>
              <td>₹500</td>
            </tr>
            <tr>
              <td>Tech Conference</td>
              <td>25 Nov 2026</td>
              <td>Coimbatore</td>
              <td>₹500</td>
            </tr>
            <tr>
              <td>Food Festival</td>
              <td>30 Nov 2026</td>
              <td>Chennai</td>
              <td>₹300</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

// MY PROFILE PAGE
function MyProfile() {
  return (
    <div>
      <h2>My Profile</h2>
      <p>Manage your personal information.</p>

      <section className="content-card">
      <h2>Personal Information</h2>

      <div className="info-item">
        <b>Name:</b>
        <span>ARUNKUMAR E</span>
      </div>

      <div className="info-item">
        <b>Email:</b>
        <span>arunkumararunnpp@gmail.com</span>
      </div>

      <div className="info-item">
        <b>Phone:</b>
        <span>8072724823</span>
      </div>

      <div className="info-item">
        <b>Role:</b>
        <span>User</span>
      </div>

      <div className="info-item">
        <b>Location:</b>
        <span>Tamil Nadu</span>
      </div>
</section>
    </div>
  );
}

// SETTINGS PAGE
function SettingsPage() {
  return (
    <div>
      <h2>Settings ⚙️</h2>
      <p>Manage your account settings.</p>

      <section className="content-card">
        <h2>Account Settings</h2>
        <p>Notification Settings</p>
        <p>Privacy Settings</p>
        <p>Change Password</p>
        <p>Account Information</p>
      </section>
    </div>
  );
}

// ORGANIZER DASHBOARD PAGE
function OrganizerDashboard() {
  return (
    <div>
      <h2>Organizer Dashboard</h2>
      <p>Welcome to your organizer dashboard.</p>

      <section className="stats">
        <div className="stat-card">
          <h3>Total Events</h3>
          <h1>12</h1>
        </div>
        <div className="stat-card">
          <h3>Total Tickets</h3>
          <h1>250</h1>
        </div>
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <h1>₹50,000</h1>
        </div>
      </section>
    </div>
  );
}

// REPORTS PAGE
function Reports() {
  return (
    <div>
      <h2>Reports</h2>
      <p>Event booking reports and statistics.</p>

      <section className="content-card">
        <h2>Booking Report</h2>
        <p>Total Bookings: 24</p>
        <p>Confirmed Bookings: 20</p>
        <p>Pending Bookings: 4</p>
        <p>Total Revenue: ₹8,500</p>
      </section>
    </div>
  );
}

// LOGOUT PAGE
function Logout() {
  return (
    <div>
      <h2>Logout</h2>
      <section className="content-card">
        <h3>You have selected Logout.</h3>
        <p>This is a demo page. Real account logout needs authentication.</p>
        <NavLink to="/">Go to Dashboard</NavLink>
      </section>
    </div>
  );
}

// MAIN APP
function App() {
  return (
    <BrowserRouter>
      <div className="app">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <h2 className="logo">EventHub</h2>
          <p className="menu-title">MENU</p>

          <nav>
            <NavLink to="/">
              <LayoutDashboard size={20} />
              Dashboard
            </NavLink>

            <NavLink to="/booking-history">
              <CalendarDays size={20} />
              Booking History
            </NavLink>

            <NavLink to="/favorites">
              <Heart size={20} />
              Favorite Events
            </NavLink>

            <NavLink to="/profile">
              <User size={20} />
              My Profile
            </NavLink>

            <NavLink to="/settings">
              <Settings size={20} />
              Settings
            </NavLink>

            <NavLink to="/organizer">
              <Building2 size={20} />
              Organizer Dashboard
            </NavLink>

            <NavLink to="/reports">
              <BarChart3 size={20} />
              Reports
            </NavLink>
          </nav>

          <div className="logout">
            <NavLink to="/logout">
              <LogOut size={20} />
              Logout
            </NavLink>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/booking-history" element={<BookingHistory />} />
            <Route path="/favorites" element={<FavoriteEvents />} />
            <Route path="/profile" element={<MyProfile />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/organizer" element={<OrganizerDashboard />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/logout" element={<Logout />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
