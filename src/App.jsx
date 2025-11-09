import React from "react";
import { useState, useEffect } from "react";

function App() {
  const [userdata, setUserdata] = useState([]);

  useEffect(() => {
    getdata();
  }, []);

  async function getdata() {
    try {
      const url = "https://dummyjson.com/users";
      let response = await fetch(url);
      let result = await response.json();
      setUserdata(result?.users);
    } catch (error) {
      console.error("The error is", error);
    }
  }
  console.log(userdata, "my responseeeee");

  return (
    <>
      <div className="d-flex h-100 row g-0 ">
        <div className="col-2 px-0">
          <div
            className="d-flex justify-content-center align-items-center "
            id="shc"
          >
            <img
              src="/assets/scriza.svg"
              alt="SCRIZA"
              className="w-75  p-3 mt-2"
            />
          </div>
          {/* ........Side--bar---start........ */}
          <div id="sidebar">
            <ul className="flex-column  nav">
              <li className="rounded" id="sidebarlist">
                <img
                  src="/assets/Dashboard.svg"
                  alt="Dashoard"
                  id="sidebarimg"
                />
                <a href="#" id="sidebaratag">
                  Dashboard
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img
                  src="/assets/Apooint.svg"
                  alt="Appointment"
                  id="sidebarimg"
                />
                <a href="#" id="sidebara2tag">
                  Appointment
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/bill.svg" alt="Billing" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Billing
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/doctor.svg" alt="Doctor" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Doctor
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/nurse.svg" alt="Nurse" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Nurse
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/staff.svg" alt="Staff" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Staff
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/patient.svg" alt="Patient" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Patient
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img
                  src="/assets/pharmacy.svg"
                  alt="pharmacy"
                  id="sidebarimg"
                />
                <a href="#" id="sidebara2tag">
                  Pharmacy
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/patho.svg" alt="phatology" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Phatology
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/blood.svg" alt="Blood-Bank" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Blood Bank
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/ambu.svg" alt="ambulance" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Ambulance
                </a>
              </li>
              <li className=" rounded hrlist " id="sidebarlist">
                <img src="/assets/hr.svg" alt="HR" id="sidebarimg" />
                <a href="#" id="sidebara2tag" className="ataghr">
                  Human Resorce
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/inven.svg" alt="Inventory" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Inventory
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/report.svg" alt="reports" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Reports
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/profile.svg" alt="profile" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Profile
                </a>
              </li>
              <li className=" rounded " id="sidebarlist">
                <img src="/assets/setting.svg" alt="Setting" id="sidebarimg" />
                <a href="#" id="sidebara2tag">
                  Setting
                </a>
              </li>
            </ul>
          </div>

          {/* ------side--bar--end----------- */}
        </div>

        <div className="col-10" id="container2">
          <nav
            className="d-flex justify-content-between align-items-center"
            id="containernavbar"
          >
            <div className="navdiv1 d-flex justify-content-around">
              <img
                src="/assets/Hamburger.svg"
                alt="Hamburger"
                className="hamburger"
              />
              <div className="searchicon d-flex p-1 m-3 my-2">
                <input
                  className="border-0 searchinput p-1"
                  type="text"
                  name="search"
                  placeholder="Search Appointments"
                />
                <img
                  src="/assets/iconsearch.svg"
                  alt="search"
                  className="mx-2"
                />
              </div>
            </div>
            <nav className="navdiv2 p-3">
              <a href="#" className="navdiv2atag mx-2 ">
                <img src="/assets/bellicon.svg" alt="bell" />
              </a>
              <a href="#" className="navdiv2atag mx-3">
                <img src="/assets/setticon.svg" alt="setting" />
              </a>

              <a href="bed" className="navdiv2atag mx-3" id="bedstatus">
                <img src="/assets/bedstatus.svg" alt="bed" className="mx-3" />
                Bed Status
              </a>
              <button className="navdiv2atag mx-2" id="navbtn">
                + Add Appointment
              </button>
              <button className="navdiv2atag mx-2" id="navbtn">
                Doctor Wise
              </button>
            </nav>
          </nav>
          <table className="table table-striped container mt-5">
            <thead>
              <tr>
                <th className="border">#</th>
                <th className="border">Patient Name</th>
                <th className="border">Appointment No.</th>
                <th className="border">Date</th>
                <th className="border">Phone Number</th>
                <th className="border">Gender</th>
                <th className="border">Doctor</th>
                <th className="border">Address</th>
                <th className="border">Priority</th>
                <th className="border">Source</th>
                <th className="border">Fees</th>
                <th className="border">Status</th>
              </tr>
            </thead>
            <tbody>
              {userdata?.map((user, index) => (
                <tr key={index}>
                  <td>{user.id}</td>
                  <td>{user.firstName}</td>
                  <td>{user.age}</td>
                  <td>{user.birthDate}</td>
                  <td>{user.phone}</td>
                  <td>{user.gender}</td>
                  <td>{user.maidenName}</td>
                  <td>
                    {user.address?.address}, {user.address?.city}
                  </td>
                  <td>{user.weight}</td>
                  <td>{user.lastName}</td>
                  <td>{user.height}</td>
                  <td>{user.eyeColor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default App;
