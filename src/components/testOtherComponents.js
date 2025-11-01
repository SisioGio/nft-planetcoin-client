import React, { useState,useEffect } from "react";
import { useMetaMask } from "./MetaMaskContext"; // Import the useMetaMask hook
import { convertGweiToEth,convertTimestampToDHMS } from "./../utils/web3Utils";
function OtherComponenents() {
  const { account, network, contract, isMetaMaskInstalled, connectMetaMask,contractData } = useMetaMask();

  const [owner,setOwner] = useState(null)




  return (
contractData?(
<div className='container-fluid border border-primary'>
    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100">Owner</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.owner }
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >Pre-sale Start Time</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.preSaleStartTime}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >Pre-sale End Time</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.preSaleEndTime}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >Owner</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.owner}
        </div>
    </div>


    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getInitialPrice</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.initialPrice}
        </div>
    </div>
 
    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getRegularSalePrice</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.regularSalePrice}
        </div>
    </div>
    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >WhiteList Capacity</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.whitelistCapacity}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getMinStakingAmount</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.minStakingAmount?.toString()}
        </div>
    </div>
    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getStakingRewardRate</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.stakingRewardRate?.toString()}
        </div>
    </div>
    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getMinUnstakingPeriod</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.minUnstakingPeriod?.toString()}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getStakingRewardFrequency</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.stakingRewardFrequency?.toString()}
        </div>
    </div>
    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getStepDuration</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.stepDuration?.toString()}
        </div>
    </div>


    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getReferralTokenReward</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.referralTokenReward?.toString()}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getMinTokensToBuy</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.minTokensToBuy?.toString()}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getWhiteListDiscount</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.whiteListDiscount?.toString()}
        </div>
    </div>
    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getTotalSupply</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.totalSupply?.toString()}
        </div>
    </div>
    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getPreSaleTokens</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.preSaleTokens?.toString()}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getPublicSaleTokens</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.publicSaleTokens?.toString()}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getTeamTokens</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.teamTokens?.toString()}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getStakingRewardTokens</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.stakingRewardTokens?.toString()}
        </div>
    </div>
    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getEcoSystemGrowthTokens</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.ecoSystemGrowthTokens?.toString()}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getLiquidityPoolTokens</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.liquidityPoolTokens?.toString()}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getPartnerShipsTokens</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.partnerShipsTokens?.toString()}
        </div>
    </div>

    <div className="row">
        <div className="col-6">
            <btn className="btn btn-primary w-100" >getReserveFundTokens</btn>
        </div>

        <div className=" col-6 align-items-center d-flex">
        {contractData?.reserveFundTokens?.toString()}
        </div>
    </div>

</div>


) : account?'loading...':"You need to connect your wallet"
   
   

  


     

  );
}

export default OtherComponenents;
