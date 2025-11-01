Create React compoenents to finalize my cyrpto currency based on smart contract.

I do have connected the app to a smart contract and I do have a MetaMaskContext file where the connection and fucntions are stored. 

Implement the remaining frontned componenets and the missing React functions to make everything possible.

The React componenets needs to use Tailwind or custom css file.

The frontend must be light, elegant and with main colors like blakc, green, gold, wihite and it must handle the different phases of the project: 
The name is PlanetCoin.
-0.00: All those information are available right after the contract creation:
	_mint(address(this), totalSupply );
        initialPrice = _initialPrice;
        regularSalePrice = _regularSalePrice;
        stakingRewardRate = _stakingRewardRate;
        presaleIsActive = false;
        minUnstakingPeriod  = _minUnstakingPeriod;
        stakingRewardFrequency = _stakingRewardFrequency;
        whitelist_capacity = _whitelist_capacity;
        whiteListDiscount=_whiteListDiscount;
        minTokensToBuy = _minTokensToBuy;
        minStakingAmount = _minStakingAmount;
        preSaleTokens= totalSupply /100 *10;
        publicSaleTokens = totalSupply  /100 *20;
        teamTokens= totalSupply  /100 *10;
        stakingRewardTokens= totalSupply  /100 *25;
        ecoSystemGrowthTokens= totalSupply  /100 *10;
        liquidityPoolTokens= totalSupply  /100 *10;
        partnerShipsTokens= totalSupply  /100 *5;
        reserveFundTokens= totalSupply  /100 *10;

          function getBalance() public view returns (uint256){
        return balanceOf(msg.sender);

    }

	Make appropriate component to render those data.
	
	- The users can now sign up for a 'whitelist' which will allow them to get a discount 'whiteListDiscount'.:
	Here is the function:
		    function signUpForWhitelist() external {
        require(!whitelist[msg.sender], "Already whitelisted");
        require(whitelist_capacity>0,"White list is not possible anymore");
        whitelist[msg.sender] = true;
        whitelist_capacity-=1;
        emit UserWhitelisted(msg.sender );
    }
	- The 'whitelisted'  users can  also shared a generate link (with their wallet address as parameter) to share it with other users not in the whitelist yet.
	This functionality will allow the invited users to call this function instead:
 function signUpForWhitelistWithReferral(address referral) external {
        require(!whitelist[msg.sender], "Already whitelisted");
        require(msg.sender != referral, "Cannot refer yourself");
        require(whitelist[referral], "Referral must be in whitelist");
        require(whitelist_capacity>0,"White list is not possible anymore");
        whitelist[msg.sender] = true;
        whitelist_capacity-=1;

        if (referral != address(0) && whitelist[referral]) {
            referrals[msg.sender] = referral;
            referralCounts[referral] += 1;
        }
        
        emit UserWhitelistedWithReferral(msg.sender, referral);
    }.
	And then users can see how many users actually registered with their link and see how many tokens will be rewarded:
function calculateReferralReward() public view returns (uint256) {

        return referralCounts[msg.sender] * 500;
    }
.
-1.00 Presale is not active: the contract has  a parameter named 'presaleIsActive' which is a Boolean and defines if the presale started or not.
	-1.1: Presale start date is not known yet: the parameter preSaleStartTime is still empty -> Show appropriate component informing that start date is not know yet
	-1.2: Presale start date is known: Show info plus the additional parameters which should exists:
			-preSaleSteps (uint256): how many  price increases there will be (steps till the end of presale)
			-preSaleTokens: How many tokens available for preSale
			-presaleIsActive: now should be false because the presale didn't start yet
			-initialPrice: initial presale start price
			-regularSalePrice: final sale price
			-stepDuration: duration  of a single step
			- preSalePlanView: There is a mapping mapping(uint256 => StepInfo) public preSaleStepsInfo; which maps a step number to a StepInfo: struct StepInfo {
        uint256 startTime;
        uint256 endTime;
        uint256 price;
    }. Display the plan and the details.

-2.00: Presale is active: The presale started and users can now buy tokens and staking them.
    -Here there are the functions should can be used:
        function getCurrentStep() public view returns (uint256){
            <!-- Retrieve the current step such as 0,1,2,3 (Render it in a better way of course) -->
        require(block.timestamp >= preSaleStartTime, "End time must be after start time");
            uint256 stepsElapsed = (block.timestamp - preSaleStartTime) / stepDuration;
            return stepsElapsed;
    }
	
    function calculatePriceIncrease() public view returns (uint256){
        <!-- Calculates the actual price increase compared to the initial price -->
        uint256 stepsElapsed =calculateStepsElapsed(preSaleStartTime, block.timestamp);
        uint256 priceIncrease = ((regularSalePrice - initialPrice) * stepsElapsed) / preSaleSteps;
        return priceIncrease;
    }
    
    function calculatePrice() public view returns (uint256) {
        <!-- Calculates the current price, it would be great to show also if the price was discounted or not based on the 'userIsWhiteListed -->
        require(presaleIsActive,"Pre-sale not started yet");
        bool userIsWhiteListed = whitelist[msg.sender];
        if ( block.timestamp > preSaleEndTime) {
            if (userIsWhiteListed){
            return regularSalePrice * (100-whiteListDiscount)/100;
            } else {
                return regularSalePrice;
            }
            
        }

        uint256 priceIncrease = calculatePriceIncrease();
        uint256 currentPrice = initialPrice+priceIncrease;
        
        if (userIsWhiteListed){
            currentPrice = currentPrice * (100-whiteListDiscount)/100;
        }
        return currentPrice;
    }

     function getTokensToBuy(uint256 msgValue) public view returns(uint256){
        <!-- Checks how many tokens you can by with the given value -->
            uint256 currentPrice = calculatePrice();
            uint256 tokensToBuy = (msgValue) / currentPrice;
            return tokensToBuy;

    }

    function buyTokens() external payable {
        <!-- Buy tokens function, maybe the client should already show the info abouut not sufficient tokens to buy left? -->
        require(presaleIsActive, "Sale not active");
        require(msg.value > 0, "Must send ETH to buy tokens.");
        bool isPublicSale = block.timestamp > preSaleEndTime;

       

        uint256 currentPrice = calculatePrice(); // Call the calculatePrice function

        uint256 tokensToBuy = (msg.value) / currentPrice;
        require(tokensToBuy>=minTokensToBuy,"Please check mininum amount of tokens to buy");

         if (isPublicSale){
            require(publicSaleTokens>0,"Public sale tokens are terminated");
            require(publicSaleTokens>=tokensToBuy,"Not enough public sale tokens left");
        } else {
            require(preSaleTokens>0,"Presale tokens are terminated");
            require(preSaleTokens>=tokensToBuy,"Not enough presaletokens left");
        }


        require(balanceOf(address(this)) >= tokensToBuy, "Not enough tokens available.");
        balances[msg.sender] += tokensToBuy;
        _transfer(address(this), msg.sender, tokensToBuy);

        if (isPublicSale){
            publicSaleTokens -= tokensToBuy;
        }else{
            preSaleTokens -= tokensToBuy;
        }
      

        emit Transfer(address(this), msg.sender, tokensToBuy); // Emit transfer event
    }

- 2.1 Tokens can be staked if the user wants:
    function stakeTokens(uint256 amount) external {
            require(amount > 0, "Amount must be greater than zero.");
            require(balanceOf(msg.sender) >= amount, "Insufficient balance.");
            require(amount >=minStakingAmount,"Min staking amount not respected");
            require(stakingRewardTokens>0,"Staking is not possible anymore");
            _transfer(msg.sender, address(this), amount);
            stakedAmount[msg.sender] += amount;
            stakingTimestamp[msg.sender] = block.timestamp;
            emit TokensStaked(msg.sender, amount);
        }
     function unstakeTokensWithReward() external {
        uint256 amount = stakedAmount[msg.sender];
        require(amount > 0, "No tokens staked");
        require(block.timestamp >= stakingTimestamp[msg.sender] + minUnstakingPeriod, "Unstake not possible yet");
        
        uint256 reward = calculateStakingReward();

        require(reward<=stakingRewardTokens,"Staking rewards tokens are not sufficient");
        stakedAmount[msg.sender] = 0;
        stakingTimestamp[msg.sender] = 0;

        _transfer(address(this), msg.sender, amount + reward);

        stakingRewardTokens-=reward;
        emit TokensUnstaked(msg.sender, amount, reward);
    }
     function unstakeTokensWithoutReward() external {
        uint256 amount = stakedAmount[msg.sender];
        require(amount > 0, "No tokens staked.");
        require(block.timestamp >= stakingTimestamp[msg.sender] + minUnstakingPeriod, "Unstake not possible yet");
        
        stakedAmount[msg.sender] = 0;
        stakingTimestamp[msg.sender] = 0;

        _transfer(address(this), msg.sender, amount);
        emit TokensUnstaked(msg.sender, amount, 0);
    }

    function calculateStakingReward() public view returns (uint256) {
        uint256 periodsStaked = (block.timestamp - stakingTimestamp[msg.sender]) / stakingRewardFrequency;
        return (stakedAmount[msg.sender] * stakingRewardRate * periodsStaked) / 100;
    }

    function getStackedTokens() public view returns (uint256) {
            
            return stakedAmount[msg.sender];
    }

    function getStackingPeriod() public view returns (uint256) {
            
            return stakingTimestamp[msg.sender] + minUnstakingPeriod;
    }


<!-- PROJECT DESCRIPTION -->

I'm doing a crypto currency project named PlanetCoin. 

Our mission is to create a project which will help into get a better word or at least try to. Users can earn money by making actions!

Those actions have to be verified by the stakers and only after a positive decision, the user will be rewarded! 
This mechanism is named Action to Earn and its our way to differentiate us! 

Plus, early joiners will be able to enter into the whitelist to get an additional discount on the sale price.

How to get rewarded?

- Invite users to sign up into the whitelist! If a user signs up with the given link, the owner of the link will receive 500 tokens!
- Post a picture, let stakers decide if the user can be rewarded or not, any action counts!
- Stake our tokens! 
- Buy during the presale!


Create all the content for a website design, include details, instructions, text to motivate people to buy, to register and to be part of the community.
Add images,illustrations and graphs! Within my contract I have the following paramaters which can be used:

"owner",
            "presaleIsActive",
            "totalSupply",
            "preSaleStartTime",
            "preSaleEndTime",
            "initialPrice",
            "regularSalePrice",
            "whitelist_capacity",
            "preSaleSteps",
            "minStakingAmount",
            "stakingRewardRate",
            "minUnstakingPeriod",
            "stakingRewardFrequency",
            "stepDuration",
            "referralTokenReward",
            "minTokensToBuy",
            "whiteListDiscount",
            "preSaleTokens",
            "publicSaleTokens",
            "teamTokens",
            "stakingRewardTokens",
            "ecoSystemGrowthTokens",
            "liquidityPoolTokens",
            "partnerShipsTokens",
            "reserveFundTokens",
            "symbol"



