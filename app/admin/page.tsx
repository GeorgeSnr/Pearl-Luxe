import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CarFront,
  LayoutDashboard,
  MapPin,
  Minus,
  Users,
} from 'lucide-react';
import { ugandaImages } from '../lib/uganda-images';

const inquiries = [
  { initials: 'DO', guest: 'Daniel Okello', route: 'Entebbe Airport → Kampala', date: '28 Dec', type: 'Airport transfer', status: 'New' },
  { initials: 'GN', guest: 'Grace Namara', route: 'Lake Victoria · private boat', date: '30 Dec', type: 'Boat hire', status: 'New' },
  { initials: 'MP', guest: 'Maya Patel', route: 'Kampala → Jinja', date: '02 Jan', type: 'City-to-city', status: 'Quoted' },
  { initials: 'JS', guest: 'John Smith', route: 'Entebbe Airport → Entebbe', date: '04 Jan', type: 'Airport transfer', status: 'Confirmed' },
];

const stats = [
  { label: 'Open inquiries', value: '04', detail: '2 received this week', Icon: BriefcaseBusiness, trend: 'up' },
  { label: 'Upcoming journeys', value: '12', detail: 'Next pickup · Entebbe', Icon: CalendarDays, trend: 'up' },
  { label: 'Monthly revenue', value: 'UGX 18.4m', detail: 'Sample monthly total', Icon: ArrowUpRight, trend: 'steady' },
];

export default function Admin() {
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-brand" href="/">
          <Image className="admin-brand-logo" src="/pearl-luxe-logo.png" alt="Pearl Luxe Chauffeur and Boat Service Across Uganda" width={2172} height={724} priority />
          <b className="admin-brand-label">OPERATIONS</b>
        </Link>
        <p className="admin-nav-label">WORKSPACE</p>
        <nav aria-label="Operations navigation">
          <a className="admin-nav-link active" href="#overview"><LayoutDashboard size={17} />Overview</a>
          <a className="admin-nav-link" href="#inquiries"><BriefcaseBusiness size={17} />Inquiries <span>04</span></a>
          <a className="admin-nav-link" href="#fleet-overview"><CarFront size={17} />Fleet</a>
          <a className="admin-nav-link" href="#team"><Users size={17} />Team</a>
        </nav>
        <div className="admin-sidebar-bottom">
          <a className="admin-nav-link" href="mailto:hello@pearlluxe.ug"><Users size={17} />Contact support</a>
          <Link className="admin-site-link" href="/">← Back to website</Link>
          <div className="admin-profile"><span>PL</span><div><strong>Pearl Luxe</strong><small>Admin workspace</small></div></div>
        </div>
      </aside>

      <section className="admin-main" id="overview">
        <header className="admin-topbar">
          <div className="admin-breadcrumb">Pearl Luxe <span>/</span> Overview</div>
          <div className="admin-topbar-right"><span className="admin-preview-pill">PREVIEW DATA</span><button type="button" aria-label="Notifications"><Bell size={18} /><i /></button></div>
        </header>
        <div className="admin-content">
          <div className="admin-welcome">
            <div><p className="admin-eyebrow">OPERATIONS · UGANDA</p><h1>Your day, at a glance.</h1><p>Keep journeys moving with a clear view of requests and pickups.</p></div>
            <Link href="/#book" className="admin-primary-link">Create an inquiry <ArrowRight size={15} /></Link>
          </div>
          <div className="admin-demo-note"><span>i</span><p>This dashboard is a visual preview. The figures and guest inquiries below are sample data, not live bookings.</p></div>

          <section className="admin-cover" style={{ backgroundImage: `linear-gradient(90deg, rgba(11, 31, 25, .88), rgba(11, 31, 25, .22)), url("${ugandaImages.kampala.url}")` }}>
            <div><p>PEARL LUXE · KAMPALA</p><h2>Thoughtful journeys.<br />Well coordinated.</h2><a href="#inquiries">View today&apos;s requests <ArrowRight size={15} /></a></div>
            <a className="admin-photo-credit" href={ugandaImages.kampala.source} target="_blank" rel="noreferrer">Photo: {ugandaImages.kampala.credit}</a>
          </section>

          <section className="admin-stat-grid" aria-label="Sample business overview">
            {stats.map(({ label, value, detail, Icon, trend }) => (
              <article className="admin-stat-card" key={label}>
                <div className="admin-stat-top"><span>{label}</span><Icon size={18} /></div>
                <strong>{value}</strong>
                <small className={trend === 'up' ? 'positive' : ''}>{trend === 'up' ? <ArrowUpRight size={13} /> : <Minus size={13} />}{detail}</small>
              </article>
            ))}
          </section>

          <div className="admin-dashboard-grid">
            <section className="admin-panel inquiry-panel" id="inquiries">
              <div className="admin-panel-heading"><div><p className="admin-eyebrow">GUEST REQUESTS</p><h2>Recent inquiries</h2></div><a href="#inquiries">View all <ArrowRight size={14} /></a></div>
              <div className="admin-table-scroll">
                <table>
                  <thead><tr><th>GUEST</th><th>JOURNEY</th><th>DATE</th><th>STATUS</th></tr></thead>
                  <tbody>{inquiries.map((inquiry) => (
                    <tr key={inquiry.guest}>
                      <td><span className="admin-guest"><i>{inquiry.initials}</i><span><strong>{inquiry.guest}</strong><small>{inquiry.type}</small></span></span></td>
                      <td><span className="admin-route"><MapPin size={13} />{inquiry.route}</span></td>
                      <td>{inquiry.date}</td>
                      <td><span className={`admin-status ${inquiry.status.toLowerCase()}`}>{inquiry.status}</span></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </section>

            <section className="admin-panel pickup-panel">
              <div className="admin-panel-heading"><div><p className="admin-eyebrow">NEXT ON THE SCHEDULE</p><h2>Upcoming pickup</h2></div><CalendarDays size={18} /></div>
              <div className="pickup-card">
                <div className="pickup-date"><strong>28</strong><span>DEC</span></div>
                <div><span className="pickup-time">10:30 AM · SAMPLE</span><h3>Entebbe Airport</h3><p>Arrival transfer · Kampala</p></div>
              </div>
              <div className="pickup-meta"><span><Users size={14} /> 2 guests</span><span><CarFront size={14} /> Business Class</span></div>
              <a href="#inquiries" className="pickup-link">See request details <ArrowRight size={14} /></a>
            </section>
          </div>

          <div className="admin-lower-grid">
            <section className="admin-panel" id="fleet-overview">
              <div className="admin-panel-heading"><div><p className="admin-eyebrow">VEHICLE CATEGORIES</p><h2>Fleet overview</h2></div><Link href="/fleet">View fleet <ArrowRight size={14} /></Link></div>
              <div className="fleet-overview-list"><span><i className="fleet-dot available" />Business Class</span><b>Availability confirmed per request</b><span><i className="fleet-dot" />Luxury SUV</span><b>Availability confirmed per request</b><span><i className="fleet-dot" />Luxury Van</span><b>Availability confirmed per request</b></div>
            </section>
            <section className="admin-panel team-panel" id="team">
              <div className="admin-panel-heading"><div><p className="admin-eyebrow">TEAM COORDINATION</p><h2>Keep everyone aligned.</h2></div><Users size={18} /></div>
              <p>Share itinerary changes and pickup notes with your operations team before the next guest arrives.</p>
              <Link href="/business">Business travel details <ArrowRight size={14} /></Link>
            </section>
          </div>
          <footer className="admin-footer"><span>PEARL LUXE OPERATIONS · PREVIEW</span><a href="mailto:hello@pearlluxe.ug">Need a hand? Contact the team</a></footer>
        </div>
      </section>
    </main>
  );
}
