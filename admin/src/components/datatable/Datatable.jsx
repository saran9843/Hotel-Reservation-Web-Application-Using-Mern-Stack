import "./datatable.scss";
import { DataGrid } from "@mui/x-data-grid";
import { userColumns } from "../../datatablesource";
import { Link, useLocation } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import axios from "axios";

const Datatable = ({columns}) => {  
  const location =useLocation()
  const path=location.pathname.split("/")[1]
  const { data, loading, error, setData } = useFetch(`${path}`);

  const handleDelete = async (id, hotelId = null) => {
    if (!id) {
        console.error("Invalid ID:", id);
        alert("Invalid user or room ID.");
        return;
    }

    let deleteUrl = `/users/${id}`; // Default for deleting users
    if (hotelId) {
        deleteUrl = `/rooms/${id}/${hotelId}`; // Use this for deleting rooms
    }

    console.log("Deleting:", deleteUrl);

    try {
        const response = await axios.delete(deleteUrl, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`, // Ensure token is included
            },
            withCredentials: true, // Ensure cookies are sent
        });

        if (response.status === 200 || response.status === 204) { // Ensure successful deletion
            console.log("Deleted successfully:", response.data);
            setData((prevData) => prevData.filter((item) => item._id !== id)); // Update UI only after success
        } else {
            console.error("Unexpected response status:", response.status);
            alert("Failed to delete item.");
        }
    } catch (error) {
        console.error("Error deleting:", error.response?.data || error);
        alert(error.response?.data?.message || "Failed to delete.");
    }
};

  
  

  const actionColumn = [
    {
      field: "action",
      headerName: "Action",
      width: 200,
      renderCell: (params) => {
        return (
          <div className="cellAction">
            <Link to={`/users/${params.row._id}`} style={{ textDecoration: "none" }}>
              <div className="viewButton">View</div>
            </Link>
            <div className="deleteButton" onClick={() => handleDelete(params.row._id)}>
              Delete
            </div>
          </div>
        );
      },
    },
  ];

  return (
    <div className="datatable">
      <div className="datatableTitle">
        {path}
        <Link to={`/${path}/new`} className="link">
          Add New
        </Link>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error fetching data</p>
      ) : (
        <DataGrid
          className="datagrid"
          rows={data}
          columns={columns.concat(actionColumn)}
          pageSize={9}
          rowsPerPageOptions={[9]}
          checkboxSelection
          getRowId={(row) => row._id}
        />
      )}
    </div>
  );
};

export default Datatable;


// import "./datatable.scss";
// import { DataGrid } from "@mui/x-data-grid";
// import { userColumns, userRows } from "../../datatablesource";
// import { Link } from "react-router-dom";
// import { useState } from "react";
// import useFetch from "../../hooks/useFetch.js"

// const Datatable = () => {
// const{data,loading,error}=useFetch("/users")
// console.log(data)
//  const handleDelete = (id) => {
//     // setData(data.filter((item) => item.id !== id));
//   };

//   const actionColumn = [
//     {
//       field: "action",
//       headerName: "Action",
//       width: 200,
//       renderCell: (params) => {
//         return (
//           <div className="cellAction">
//             <Link to="/users/test" style={{ textDecoration: "none" }}>
//               <div className="viewButton">View</div>
//             </Link>
//             <div
//               className="deleteButton"
//               onClick={() => handleDelete(params.row.id)}
//             >
//               Delete
//             </div>
//           </div>
//         );
//       },
//     },
//   ];
//   return (
//     <div className="datatable">
//       <div className="datatableTitle">
//         Add New User
//         <Link to="/users/new" className="link">
//           Add New
//         </Link>
//       </div>
//       <DataGrid
//         className="datagrid"
//         rows={data}
//         columns={userColumns.concat(actionColumn)}
//         pageSize={9}
//         rowsPerPageOptions={[9]}
//         checkboxSelection
//         getRowId={row=>row._id}
//       />
//     </div>
//   );
// };

// export default Datatable;