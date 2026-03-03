'use client'

import Image from "next/image";
import Button from "@mui/material/Button";
import { gql } from '@apollo/client';
import { useQuery } from "@apollo/client/react";
import SectionTitle from "./src/component/commonComponent/SectionTitle";
import EmployeesOnLeaveSection from "./src/component/dashboard/EmployeesOnLeaveSection";


const GET_COMPANY_INFO = gql`
    query {
      company {
        ceo
      }
      roadster {
        apoapsis_au
      }
    }
  `;

export default function Home() {
  const { data, loading, error } = useQuery(GET_COMPANY_INFO);

  return (
    <div className="p-20">
      <main className="">
       {/* Employee on leave section */}
       <EmployeesOnLeaveSection/>
      </main>
    </div>
  );
}
