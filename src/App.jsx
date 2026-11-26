import React from 'react';
import Card from './components/Card'; // Path apne folder ke hisaab se check kar lein
import './App.css'; // Apni CSS file ka naam

const jobs = [
  {
    id: 1,
    companyName: "Systems Limited",
    companyImage: "https://imgs.search.brave.com/2iTUmi5QH3kjSj7m5fWfefFf3kc1XjIIvYOmOUfEmB8/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vMjgw/eDI4MF9SUy9mMC9j/ZS8xOC9mMGNlMThm/NWMzMWM3YWZkNzA0/Y2Y1NDNmMjM1NmZm/My5qcGc",
    country: "Pakistan",
    city: "Lahore",
    opening: "Frontend Developer",
    tag1: "Senior Level",
    tag2: "Full Time",
    tag3: "PKR 180k - 250k/month"
  },
  {
    id: 2,
    companyName: "Netsol Technologies",
    companyImage: "https://imgs.search.brave.com/VmQDugLLOUfSIABCmeOOZeWN5cCAlKtLWguXv37IM5M/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9yZXNv/dXJjZS5nbG9iZW5l/d3N3aXJlLmNvbS9S/ZXNvdXJjZS9Eb3du/bG9hZC8wZjg1NDJk/ZC0xNmY1LTQ4NmEt/OTllMS1lZjllZGNh/MjZkMjg_c2l6ZT0x",
    country: "Pakistan",
    city: "Lahore",
    opening: "React Developer",
    tag1: "Junior Level",
    tag2: "Part Time",
    tag3: "PKR 60k - 90k/month"
  },
  {
    id: 3,
    companyName: "10Pearls",
    companyImage: "https://imgs.search.brave.com/w61B-dhJTafPuHlOrHWI3rdkVTtLlfJkOZCxi_kjNFg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtcGxhdGZvcm0u/OTlzdGF0aWMuY29t/L3lkeW9nenVIRkM0/VGpFSU54dElBUUpy/QjdJQT0vNTAweDUw/MC90b3Avc21hcnQv/OTlkZXNpZ25zLWNv/bnRlc3RzLWF0dGFj/aG1lbnRzLzI0LzI0/NTI4L2F0dGFjaG1l/bnRfMjQ1MjgwNDA",
    country: "Pakistan",
    city: "Karachi",
    opening: "UI/UX Designer",
    tag1: "Senior Level",
    tag2: "Full Time",
    tag3: "PKR 200k - 300k/month"
  },
  {
    id: 4,
    companyName: "Arbisoft",
    companyImage:"https://imgs.search.brave.com/Ms4UUB0xCK5izoYrHxAwRI_bWnxKyTzXmHnfSqC-PYQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/LW1hcnF1ZS5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMjYv/MDkvTG9nby1kZS1V/Ymlzb2Z0LTUwMHgy/ODEuanBn",
    country: "Pakistan",
    city: "Lahore",
    opening: "JavaScript Developer",
    tag1: "Junior Level",
    tag2: "Full Time",
    tag3: "PKR 70k - 110k/month"
  },
  {
    id: 5,
    companyName: "Devsinc",
    companyImage: "https://imgs.search.brave.com/-XzG_hafF7dsEGL8i-T2i56eM_8RbFJEq9LyDoDzCgQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jb25z/dW1lcnNpdGVpbWFn/ZXMudHJ1c3RwaWxv/dC5uZXQvYnVzaW5l/c3MtdW5pdHMvNjU0/ZTcxMDllYmZhNzll/OTQzZmU4N2U1LTE5/OHgxNDktMXguanBn",
    country: "Pakistan",
    city: "Lahore",
    opening: "Backend Developer",
    tag1: "Senior Level",
    tag2: "Part Time",
    tag3: "PKR 150k - 220k/month"
  },
  {
    id: 6,
    companyName: "TRG Pakistan",
    companyImage: "https://imgs.search.brave.com/SrXAHXv3kn8qwBLdKmZqog85dWefGmHjkA_pjdnTSv4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy8x/LzE2L1RSR19QYWtp/c3Rhbl9sb2dvLnBu/Zw",
    country: "Pakistan",
    city: "Karachi",
    opening: "Software Engineer",
    tag1: "Junior Level",
    tag2: "Full Time",
    tag3: "PKR 80k - 120k/month"
  },
  {
    id: 7,
    companyName: "Contour Software",
    companyImage: "https://imgs.search.brave.com/DFHueR-ysy_MYNOKL-MwY--hQ-sro_XnfJylINB50Dg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4t/aW1hZ2VzLmhpbWFs/YXlhcy5hcHAvb3Vy/dnoxNmEzYjg5MWt3/bHJqOHlzMmVjNDJh/YQ",
    country: "Pakistan",
    city: "Lahore",
    opening: "Full Stack Developer",
    tag1: "Senior Level",
    tag2: "Full Time",
    tag3: "PKR 220k - 350k/month"
  },
  {
    id: 8,
    companyName: "Tkxel",
    companyImage: "https://imgs.search.brave.com/iHpMZIuSdXvq9rfIvSBk0LD8gNci3Lnx1jTwLX7JeNc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9kMWhi/cHIwOXB3ejBzay5j/bG91ZGZyb250Lm5l/dC9sb2dvX3VybC90/a3hlbC1mZGUyYTgy/ZA",
    country: "Pakistan",
    city: "Islamabad",
    opening: "React.js Developer",
    tag1: "Junior Level",
    tag2: "Part Time",
    tag3: "PKR 50k - 85k/month"
  },
  {
    id: 9,
    companyName: "Confiz",
    companyImage: "https://imgs.search.brave.com/Tzo6K-OmBSP9j05oDT8rrZ7P1FFMR4M8yMAiz776cdc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bG9nby5kZXYvY29u/Zml6LmNvbT90b2tl/bj1wa19WVVU3X3pf/SFRBdTNpY1lmZ21W/empBJnNpemU9MTYw/JmZvcm1hdD1wbmcm/cmV0aW5hPXRydWU",
    country: "Pakistan",
    city: "Lahore",
    opening: "Mobile App Developer",
    tag1: "Senior Level",
    tag2: "Full Time",
    tag3: "PKR 180k - 280k/month"
  },
  {
    id: 10,
    companyName: "S&P Global",
    companyImage: "https://imgs.search.brave.com/DUkmCE45Y2hy5T0wegU16KqCiH5Jmj2IYg5OWHMTu8k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/d2lrLmNvbS9jb250/ZW50L3VwbG9hZHMv/aW1hZ2VzL3NwLWds/b2JhbDI4OTEubG9n/b3dpay5jb20ud2Vi/cA",
    country: "Pakistan",
    city: "Islamabad",
    opening: "Data Analyst",
    tag1: "Junior Level",
    tag2: "Full Time",
    tag3: "PKR 90k - 140k/month"
  }
];

function App() {
  return (
    <div className='parent'>
      {jobs.map(function(elem) {
        return (
          <Card 
            key={elem.id} 
            companyName={elem.companyName} 
            companyImage={elem.companyImage}
            opening={elem.opening}
            city={elem.city}
            country={elem.country}
            tag1={elem.tag1}
            tag2={elem.tag2}
            tag3={elem.tag3}
          />
        );
      })}
    </div>
  );
}

export default App;