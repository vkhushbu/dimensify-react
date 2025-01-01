"use client";
import { Input } from "antd";
import styled from "styled-components";
import {  MdSearch } from "react-icons/md";

const PrimaryInput = styled(Input)`
  width: 648px;
  height: 61px;
  position: relative;
  top: 30px;
  gap: 0px;
  border: 1px solid #dedede;
  font-size: 16px;
  line-height: 25.6px;
  text-align: left;
  border-radius: 20px;

  &::placeholder {
    color: #bfbfbf;
    font-style: italic;
  }

  &:hover {
    border-color: #dedede; /* Border color on hover */
    opacity: 1; /* Make visible on hover */
  }

  &:focus {
    border-color: #dedede; /* Border color on focus */
    box-shadow: 0 0 2px rgba(7, 7, 7, 0.5);
    outline: none;
    opacity: 1;
  }
`;

const InputComponent = () => {
  return (
    <PrimaryInput
      prefix={<MdSearch size={24}/>}
      placeholder="Search by Model or Artist name"
    />
  );
};

export default InputComponent;
