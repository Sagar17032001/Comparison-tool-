import { useState } from "react";
import { diff_match_patch } from "diff-match-patch";
import "./ComparsionDasboard.css";
import { IoAddOutline } from "react-icons/io5";
import { IoIosRemove } from "react-icons/io";
import noDataImage from "../assets/no-data.svg"


const ComparisonDashboard = () => {
  const [precheck, setPreCheck] = useState("No data available!");
  const [postcheck, setPostCheck] = useState("No data available!");
  const [preInputFile, setPreInputFile] = useState(null);
  const [postInputFile, setPostInputFile] = useState(null);
  const [count, setCount] = useState(0);
  
  //   const [state, setState] = useState('')

  const handleFileChange1 = (e) => {
    const file = e.target.files[0];
    setPreInputFile(file);
    const reader = new FileReader();
    reader.readAsText(file);
    reader.onload = () => {
      setPreCheck(reader.result);
    };
    // reader.onerror = () => {
    //   console.log("file error", reader.error);
    // };
  };

  const handleFileChange2 = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsText(file);
    reader.onload = () => {
      setPostCheck(reader.result);
    };
    // reader.onerror = () => {
    //   console.log("file error", reader.error);
    // };
    setPostInputFile(file);
  };

  const handleClick = async (index) => {
    if (postInputFile && preInputFile) {
      const dmp = new diff_match_patch();
      const diffs = dmp.diff_main(precheck, postcheck);
      dmp.diff_cleanupSemantic(diffs);
      if((preInputFile.length !== null) && (postInputFile.length !== null)){
        setCount(1);
        console.log(count)
      }
      

      // Generate HTML with word-by-word differences
      const diffHtmlPrecheck = diffs
        .map((part) => {
          const color =
            part[0] === 1 ? "green" : part[0] === -1 ? "red" : "black";
          return `<span style="color:${color}" id="${color}">${part[1]}</span>`;
        })
        .join("");

      const diffHtmlPostcheck = diffs
        .map((part) => {
          const color =
            part[0] === 1 ? "green" : part[0] === -1 ? "red" : "black";
          return `<span style="color:${color}" id="${color}1">${part[1]}</span>`;
        })
        .join("");

      setPreCheck(diffHtmlPrecheck);
      setPostCheck(diffHtmlPostcheck);
    } 
  };

  return (
    <>
      <div className="data-div">
        <div className="navbar1">
          <span className="navbar-logo">
            <img
              style={{ height: "20px", width: "20px" }}
              src="https://companieslogo.com/img/orig/AAF.L-b291d43d.png?t=1652587130"
            ></img>{" "}
            A<span style={{color:"black"}}>C</span>T
          </span>
          <button
            style={{ padding: "10px", display:'flex', alignItems:"center" }}
            className="newComparisonButton"
            onClick={() => window.location.reload()}
          >
            <IoAddOutline style={{height:"15px", width:"15px"}} /> &nbsp;New Comparison{" "}
          </button>
        </div>

        {
          count === 0 ? <>
          <div className="navbar2">
            <div
              style={{
                border: "1px solid rgb(131, 11, 11)",
                padding: "5px",
                borderRadius: "3px",
              }}
            >
              <label style={{ fontSize: "small", fontWeight: "bold", color:'red' }}>
                Select File 1{" "}
              </label>
              <input type="file" onChange={handleFileChange1} />
            </div>

            <div
              style={{
                border: "1px solid rgb(131, 11, 11)",
                padding: "5px",
                borderRadius: "3px",
              }}
            >
              <label style={{ fontSize: "small", fontWeight: "bold", color:"green" }}>
                Select File 2{" "}
              </label>
              <input type="file" onChange={handleFileChange2} />
            </div>

            <button
              style={{ padding: "10px", display:"flex", alignItems:"center" }}
              className="checkDiffrenceButton"
              onClick={handleClick}
              disabled = {count}
            >
             <IoIosRemove style={{height:"15px", width:"15px"}} />  &nbsp; Check Difference
            </button>
          </div></> : <></>
        }

        {/* {error && <p className="error-text">{error}</p>} */}

        {/* {precheck === "No data available!" ||
        postcheck === "No data available!" ? (
          <>
            <center>
              <div
                style={{ marginTop: "10px", color: "red", fontWeight: "bold" }}
              >
                Please Select both the file to see the comparison!
              </div>
            </center>
          </>
        ) : (
          <>
            <div style={{ display: "flex", flexDirection: "row" }}>
              <pre>
                <center>
                  <h2>Precheck</h2>
                </center>
                <div
                  style={{
                    border: "1px solid black",
                    margin: "10px",
                    width: "600px",
                    padding: "5px",
                    fontSize: "10px",
                    overflow: "auto",
                    borderRadius: "5px",
                  }}
                  className="precheck"
                  dangerouslySetInnerHTML={{ __html: precheck }}
                ></div>
              </pre>

              <pre>
                <center>
                  <h2>Postcheck</h2>
                </center>
                <div
                  style={{
                    border: "1px solid black",
                    margin: "10px",
                    width: "600px",
                    padding: "5px",
                    fontSize: "10px",
                    overflow: "auto",
                    borderRadius: "5px",
                  }}
                  className="postcheck"
                  dangerouslySetInnerHTML={{ __html: postcheck }}
                ></div>
              </pre>
            </div>
          </>
        )} */}

        {(preInputFile === null || postInputFile === null) ? <><center style={{marginTop:"1rem"}}><img  style={{height:"37%", width:"37%"}} src={noDataImage}></img><div>Please select both the files.</div></center></> : <>
            <div style={{ display: "flex", flexDirection: "row" }}>
              <pre>
                <center>
                  <h2 style={{color:"red"}}>{preInputFile?.name}</h2>
                </center>
                <div
                  style={{
                    border: "1px solid rgb(131, 11, 11)",
                    margin: "10px",
                    width: "600px",
                    padding: "5px",
                    fontSize: "10px",
                    overflow: "auto",
                    borderRadius: "5px",
                  }}
                  className="precheck"
                  dangerouslySetInnerHTML={{ __html: precheck }}
                ></div>
              </pre>

              <pre>
                <center>
                  <h2 style={{color:"green"}}>{postInputFile?.name}</h2>
                </center>
                <div
                  style={{
                    border: "1px solid rgb(131, 11, 11)",
                    margin: "10px",
                    width: "600px",
                    padding: "5px",
                    fontSize: "10px",
                    overflow: "auto",
                    borderRadius: "5px",
                  }}
                  className="postcheck"
                  dangerouslySetInnerHTML={{ __html: postcheck }}
                ></div>
              </pre>
            </div>
          </>}

      </div>
    </>
  );
};

export default ComparisonDashboard;
