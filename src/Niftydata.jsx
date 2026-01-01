import React, { useState, useEffect } from "react";
import axios from "axios";

const Niftydata = () => {

  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://capital.pesb.co.in:5500/PESB/backoffice/GETNifty50/"
        );
        console.log(response.data.data);

        // Convert object response to array
        setData(Object.values(response.data.data));

        console.log("Fetched data successfully");
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Open</th>
            <th>YearHigh</th>
            <th>YearLow</th>
            <th>Close</th>
            <th>Volume</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.symbol}</td>
              <td>{item.open}</td>
              <td>{item.yearHigh}</td>
              <td>{item.yearLow}</td>
              <td>{item.lastPrice}</td>
              <td>{item.totalTradedVolume}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Niftydata;
