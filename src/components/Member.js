import React, { useState } from "react";
import Swal from "sweetalert2";


export default function MemberPage({addMember1,mem,ondelete}) {


  const [members, setMembers] = useState({
    name: "",
    email: "",
    phone: "",
    membership: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMembers({ ...members, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!members.name || !members.email || !members.phone) {
       Swal.fire({
              icon: "error",
              title: "Oops...",
              text: " Fields are empty",
            
            });
      return;
    }
   addMember1(members);

     console.log("me--->",members);
    setMembers({name:'',email:'',phone:'',membership:''})
    Swal.fire({
  title: "Member Successfully Added",
  icon: "success",
  draggable: true
});
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">📚 Library Members</h2>

      {/* Add Member Form */}
      <div className="card p-3 mb-4 shadow-sm">
        <h5>Add New Member</h5>
        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-3">
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Full Name"
              value={members.name}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Email"
              value={members.email}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2">
            <input
              type="text"
              name="phone"
              className="form-control"
              placeholder="Phone"
              value={members.phone}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2">
            <select
              name="membership"
              className="form-select"
              value={members.membership}
              onChange={handleChange}
            >
              <option>Basic</option>
              <option>Silver</option>
              <option>Gold</option>
            </select>
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-success w-100">
              Add Member
            </button>
          </div>
        </form>
      </div>

      {/* Member List Table */}
      <div className="card p-3 shadow-sm">
        <h5>Member List</h5>
        <table className="table table-striped table-bordered mt-3">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Membership</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {mem.length > 0 ? (
              mem.map((member) => (
                <tr key={member.id}>
                  <td>{member.id}</td>
                  <td>{member.name}</td>
                  <td>{member.email}</td>
                  <td>{member.phone}</td>
                  <td>{member.membership}</td>
                  <td>
                    <button className=' btn btn-danger btn-sm ' onClick={()=>ondelete(member.id)} >Delete</button>

                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
