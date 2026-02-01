// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    // Store scenes for back navigation
    let previousScene = null;
    
    // Hover effect function for buttons
    function addButtonHoverEffect(button) {
        button.addEventListener('mouseenter', function() {
            this.style.background = '#C08081';
            this.style.borderColor = '#C08081';
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 8px 20px rgba(183, 110, 121, 0.4)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.background = '#B76E79';
            this.style.borderColor = '#B76E79';
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
        });
    }
    
    // Function to create main scene (first screen)
    function createMainScene() {
        document.body.innerHTML = '';
        
        // Set background
        document.body.style.background = 'linear-gradient(135deg, #fff0f5 0%, #ffe4e8 50%, #ffd6d9 100%)';
        document.body.style.display = 'flex';
        document.body.style.justifyContent = 'center';
        document.body.style.alignItems = 'center';
        document.body.style.minHeight = '100vh';
        document.body.style.fontFamily = 'Arial, sans-serif';
        
        // Create cute box WITH HOVER EFFECT
        const cuteBox = document.createElement('div');
        cuteBox.style.background = 'white';
        cuteBox.style.padding = '40px';
        cuteBox.style.borderRadius = '25px';
        cuteBox.style.border = '2px solid #B76E79';
        cuteBox.style.boxShadow = '0 0 15px rgba(183, 110, 121, 0.5), 0 10px 30px rgba(255, 107, 107, 0.2), 0 5px 15px rgba(255, 182, 193, 0.3)';
        cuteBox.style.textAlign = 'center';
        cuteBox.style.maxWidth = '500px';
        cuteBox.style.margin = '20px';
        cuteBox.style.transition = 'all 0.3s ease';
        cuteBox.style.cursor = 'default';
        
        // Add hover effect to the main box
        cuteBox.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 0 25px rgba(183, 110, 121, 0.7), 0 15px 35px rgba(255, 107, 107, 0.25), 0 8px 20px rgba(255, 182, 193, 0.35)';
        });
        
        cuteBox.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 0 15px rgba(183, 110, 121, 0.5), 0 10px 30px rgba(255, 107, 107, 0.2), 0 5px 15px rgba(255, 182, 193, 0.3)';
        });
        
        // Add message
        const message = document.createElement('div');
        message.innerHTML = `
            <p style="font-family: 'Dancing Script', cursive; font-size: 2.5rem; font-weight: bold; color: #B76E79; margin-bottom: 5px; text-shadow: 2px 2px 4px rgba(183, 110, 121, 0.2);">Hello, my lil cutie.</p>
            <p style="font-family: 'Dancing Script', cursive; font-size: 2.5rem; font-weight: bold; color: #B76E79; margin-top: 5px; margin-bottom: 30px; text-shadow: 2px 2px 4px rgba(183, 110, 121, 0.2);">Do you love me?</p>
            <div style="display: flex; justify-content: center; gap: 30px; margin-top: 20px;">
                <button class="yes-btn" style="padding: 12px 35px; font-size: 1.3rem; background: #B76E79; color: white; border: 2px solid #B76E79; border-radius: 15px; cursor: pointer; font-family: 'Comic Neue', cursive; font-weight: bold; transition: all 0.3s ease; box-shadow: 0 5px 15px rgba(183, 110, 121, 0.3); min-width: 120px;">YES</button>
                <button class="yes-btn" style="padding: 12px 35px; font-size: 1.3rem; background: #B76E79; color: white; border: 2px solid #B76E79; border-radius: 15px; cursor: pointer; font-family: 'Comic Neue', cursive; font-weight: bold; transition: all 0.3s ease; box-shadow: 0 5px 15px rgba(183, 110, 121, 0.3); min-width: 120px;">YES</button>
            </div>
        `;
        
        cuteBox.appendChild(message);
        document.body.appendChild(cuteBox);
        
        // Add event listeners to YES buttons
        document.querySelectorAll('.yes-btn').forEach(btn => {
            addButtonHoverEffect(btn);
            btn.addEventListener('click', function() {
                previousScene = 'main';
                createFirstResponseScene();
            });
        });
    }
    
    // Function to create first response scene
    function createFirstResponseScene() {
        document.body.innerHTML = '';
        
        // Set background
        document.body.style.background = 'linear-gradient(135deg, #fff0f5 0%, #ffe4e8 50%, #ffd6d9 100%)';
        document.body.style.display = 'flex';
        document.body.style.justifyContent = 'center';
        document.body.style.alignItems = 'center';
        document.body.style.minHeight = '100vh';
        document.body.style.fontFamily = 'Arial, sans-serif';
        
        // Create message box
        const messageBox = document.createElement('div');
        messageBox.style.background = 'white';
        messageBox.style.padding = '40px';
        messageBox.style.borderRadius = '25px';
        messageBox.style.border = '2px solid #B76E79';
        messageBox.style.boxShadow = '0 0 15px rgba(183, 110, 121, 0.5), 0 10px 30px rgba(255, 107, 107, 0.2), 0 5px 15px rgba(255, 182, 193, 0.3)';
        messageBox.style.textAlign = 'center';
        messageBox.style.maxWidth = '500px';
        messageBox.style.margin = '20px';
        messageBox.style.transition = 'all 0.3s ease';
        
        // Add message
        const message = document.createElement('h1');
        message.textContent = "Oh wow... I really thought you wouldn't say yes. Guess I was wrong!";
        message.style.fontFamily = "'Comic Neue', cursive";
        message.style.fontSize = '1.8rem';
        message.style.color = '#B76E79';
        message.style.lineHeight = '1.5';
        message.style.marginBottom = '40px';
        
        // Create buttons container
        const buttonsContainer = document.createElement('div');
        buttonsContainer.style.display = 'flex';
        buttonsContainer.style.justifyContent = 'center';
        buttonsContainer.style.gap = '30px';
        buttonsContainer.style.marginTop = '20px';
        
        // Create Go Back button
        const backButton = document.createElement('button');
        backButton.textContent = 'Go Back';
        backButton.style.padding = '12px 35px';
        backButton.style.fontSize = '1.3rem';
        backButton.style.background = '#B76E79';
        backButton.style.color = 'white';
        backButton.style.border = '2px solid #B76E79';
        backButton.style.borderRadius = '15px';
        backButton.style.cursor = 'pointer';
        backButton.style.fontFamily = "'Comic Neue', cursive";
        backButton.style.fontWeight = 'bold';
        backButton.style.transition = 'all 0.3s ease';
        backButton.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
        backButton.style.minWidth = '120px';
        
        // Create Next button
        const nextButton = document.createElement('button');
        nextButton.textContent = 'Next';
        nextButton.style.padding = '12px 35px';
        nextButton.style.fontSize = '1.3rem';
        nextButton.style.background = '#B76E79';
        nextButton.style.color = 'white';
        nextButton.style.border = '2px solid #B76E79';
        nextButton.style.borderRadius = '15px';
        nextButton.style.cursor = 'pointer';
        nextButton.style.fontFamily = "'Comic Neue', cursive";
        nextButton.style.fontWeight = 'bold';
        nextButton.style.transition = 'all 0.3s ease';
        nextButton.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
        nextButton.style.minWidth = '120px';
        
        // Add hover effects
        addButtonHoverEffect(backButton);
        addButtonHoverEffect(nextButton);
        
        // Go Back button - go to main scene
        backButton.addEventListener('click', function() {
            createMainScene();
        });
        
        // Next button - go to forgiveness scene
        nextButton.addEventListener('click', function() {
            previousScene = 'firstResponse';
            createForgivenessScene();
        });
        
        // Add buttons
        buttonsContainer.appendChild(backButton);
        buttonsContainer.appendChild(nextButton);
        messageBox.appendChild(message);
        messageBox.appendChild(buttonsContainer);
        document.body.appendChild(messageBox);
    }
    
    // Function to create forgiveness scene
    function createForgivenessScene() {
        document.body.innerHTML = '';
        
        // Set background
        document.body.style.background = 'linear-gradient(135deg, #fff0f5 0%, #ffe4e8 50%, #ffd6d9 100%)';
        document.body.style.display = 'flex';
        document.body.style.justifyContent = 'center';
        document.body.style.alignItems = 'center';
        document.body.style.minHeight = '100vh';
        document.body.style.fontFamily = 'Arial, sans-serif';
        
        // Create forgiveness box
        const forgivenessBox = document.createElement('div');
        forgivenessBox.style.background = 'white';
        forgivenessBox.style.padding = '40px';
        forgivenessBox.style.borderRadius = '25px';
        forgivenessBox.style.border = '2px solid #B76E79';
        forgivenessBox.style.boxShadow = '0 0 15px rgba(183, 110, 121, 0.5), 0 10px 30px rgba(255, 107, 107, 0.2), 0 5px 15px rgba(255, 182, 193, 0.3)';
        forgivenessBox.style.textAlign = 'center';
        forgivenessBox.style.maxWidth = '500px';
        forgivenessBox.style.margin = '20px';
        forgivenessBox.style.transition = 'all 0.3s ease';
        
        // Add message
        const forgivenessMessage = document.createElement('h1');
        forgivenessMessage.textContent = "Before I ask you anything else, I just want to ask for your forgiveness. Will you forgive me?";
        forgivenessMessage.style.fontFamily = "'Comic Neue', cursive";
        forgivenessMessage.style.fontSize = '1.8rem';
        forgivenessMessage.style.color = '#B76E79';
        forgivenessMessage.style.lineHeight = '1.5';
        forgivenessMessage.style.marginBottom = '40px';
        
        // Create buttons container
        const forgivenessButtons = document.createElement('div');
        forgivenessButtons.style.display = 'flex';
        forgivenessButtons.style.justifyContent = 'center';
        forgivenessButtons.style.gap = '30px';
        forgivenessButtons.style.marginTop = '20px';
        
        // Create YES button
        const forgiveYesButton = document.createElement('button');
        forgiveYesButton.textContent = 'YES';
        forgiveYesButton.style.padding = '12px 35px';
        forgiveYesButton.style.fontSize = '1.3rem';
        forgiveYesButton.style.background = '#B76E79';
        forgiveYesButton.style.color = 'white';
        forgiveYesButton.style.border = '2px solid #B76E79';
        forgiveYesButton.style.borderRadius = '15px';
        forgiveYesButton.style.cursor = 'pointer';
        forgiveYesButton.style.fontFamily = "'Comic Neue', cursive";
        forgiveYesButton.style.fontWeight = 'bold';
        forgiveYesButton.style.transition = 'all 0.3s ease';
        forgiveYesButton.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
        forgiveYesButton.style.minWidth = '120px';
        
        // Create NO button
        const forgiveNoButton = document.createElement('button');
        forgiveNoButton.textContent = 'NO';
        forgiveNoButton.style.padding = '12px 35px';
        forgiveNoButton.style.fontSize = '1.3rem';
        forgiveNoButton.style.background = '#B76E79';
        forgiveNoButton.style.color = 'white';
        forgiveNoButton.style.border = '2px solid #B76E79';
        forgiveNoButton.style.borderRadius = '15px';
        forgiveNoButton.style.cursor = 'pointer';
        forgiveNoButton.style.fontFamily = "'Comic Neue', cursive";
        forgiveNoButton.style.fontWeight = 'bold';
        forgiveNoButton.style.transition = 'all 0.3s ease';
        forgiveNoButton.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
        forgiveNoButton.style.minWidth = '120px';
        
        // Add hover effects
        addButtonHoverEffect(forgiveYesButton);
        addButtonHoverEffect(forgiveNoButton);
        
        // YES button click
        forgiveYesButton.addEventListener('click', function() {
            forgivenessBox.innerHTML = '';
            
            const thankYou = document.createElement('h1');
            thankYou.textContent = "Thank you for forgiving me! You have such a big heart! 💖";
            thankYou.style.fontFamily = "'Comic Neue', cursive";
            thankYou.style.fontSize = '1.8rem';
            thankYou.style.color = '#B76E79';
            thankYou.style.lineHeight = '1.5';
            thankYou.style.padding = '20px';
            
            const nextButton = document.createElement('button');
            nextButton.textContent = 'Next';
            nextButton.style.marginTop = '30px';
            nextButton.style.padding = '12px 35px';
            nextButton.style.fontSize = '1.3rem';
            nextButton.style.background = '#B76E79';
            nextButton.style.color = 'white';
            nextButton.style.border = '2px solid #B76E79';
            nextButton.style.borderRadius = '15px';
            nextButton.style.cursor = 'pointer';
            nextButton.style.fontFamily = "'Comic Neue', cursive";
            nextButton.style.fontWeight = 'bold';
            nextButton.style.transition = 'all 0.3s ease';
            nextButton.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
            
            addButtonHoverEffect(nextButton);
            nextButton.addEventListener('click', function() {
                previousScene = 'forgiveness';
                createValentineScene();
            });
            
            forgivenessBox.appendChild(thankYou);
            forgivenessBox.appendChild(nextButton);
        });
        
        // NO button - make it run away smoothly
        forgiveNoButton.addEventListener('mouseover', function() {
            const x = Math.random() * (window.innerWidth - this.offsetWidth - 100) + 50;
            const y = Math.random() * (window.innerHeight - this.offsetHeight - 100) + 50;
            
            // Smooth transition for the NO button
            this.style.transition = 'all 0.5s ease';
            this.style.position = 'fixed';
            this.style.left = `${x}px`;
            this.style.top = `${y}px`;
            this.style.zIndex = '1000';
            
            // SMOOTH VISIBLE ALIGNMENT for YES button to center
            forgiveYesButton.style.transition = 'all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)';
            forgiveYesButton.style.marginLeft = 'auto';
            forgiveYesButton.style.marginRight = 'auto';
            forgiveYesButton.style.transform = 'translateX(calc(50% - 60px)) scale(1.05)';
            
            // Make buttons container adjust smoothly
            forgivenessButtons.style.transition = 'all 0.7s ease';
            forgivenessButtons.style.justifyContent = 'center';
        });
        
        // When NO button leaves, reset YES button smoothly
        forgiveNoButton.addEventListener('mouseleave', function() {
            // Reset YES button position smoothly when NO is no longer hovered
            setTimeout(() => {
                forgiveYesButton.style.transition = 'all 0.5s ease';
                forgiveYesButton.style.marginLeft = '0';
                forgiveYesButton.style.marginRight = '0';
                forgiveYesButton.style.transform = 'translateX(0) scale(1)';
            }, 300);
        });
        
        forgiveNoButton.addEventListener('click', function() {
            const sadMessage = document.createElement('p');
            sadMessage.textContent = "Please forgive me! I'll keep asking! 😢";
            sadMessage.style.fontFamily = "'Comic Neue', cursive";
            sadMessage.style.fontSize = '1.5rem';
            sadMessage.style.color = '#B76E79';
            sadMessage.style.marginTop = '20px';
            sadMessage.style.fontWeight = 'bold';
            
            forgivenessBox.appendChild(sadMessage);
            
            setTimeout(() => {
                if (sadMessage.parentNode) {
                    sadMessage.remove();
                }
            }, 2000);
        });
        
        // Add buttons
        forgivenessButtons.appendChild(forgiveYesButton);
        forgivenessButtons.appendChild(forgiveNoButton);
        forgivenessBox.appendChild(forgivenessMessage);
        forgivenessBox.appendChild(forgivenessButtons);
        document.body.appendChild(forgivenessBox);
    }
    
    // Function to create Valentine scene
    function createValentineScene() {
        document.body.innerHTML = '';
        
        // Set background
        document.body.style.background = 'linear-gradient(135deg, #fff0f5 0%, #ffe4e8 50%, #ffd6d9 100%)';
        document.body.style.display = 'flex';
        document.body.style.justifyContent = 'center';
        document.body.style.alignItems = 'center';
        document.body.style.minHeight = '100vh';
        document.body.style.fontFamily = 'Arial, sans-serif';
        
        // Create Valentine box
        const valentineBox = document.createElement('div');
        valentineBox.style.background = 'white';
        valentineBox.style.padding = '40px';
        valentineBox.style.borderRadius = '25px';
        valentineBox.style.border = '2px solid #B76E79';
        valentineBox.style.boxShadow = '0 0 15px rgba(183, 110, 121, 0.5), 0 10px 30px rgba(255, 107, 107, 0.2), 0 5px 15px rgba(255, 182, 193, 0.3)';
        valentineBox.style.textAlign = 'center';
        valentineBox.style.maxWidth = '500px';
        valentineBox.style.margin = '20px';
        valentineBox.style.transition = 'all 0.3s ease';
        
        // Add message
        const valentineMessage = document.createElement('h1');
        valentineMessage.textContent = "Will you be my Valentine?";
        valentineMessage.style.fontFamily = "'Dancing Script', cursive";
        valentineMessage.style.fontSize = '2.5rem';
        valentineMessage.style.fontWeight = 'bold';
        valentineMessage.style.color = '#B76E79';
        valentineMessage.style.lineHeight = '1.5';
        valentineMessage.style.marginBottom = '40px';
        valentineMessage.style.textShadow = '2px 2px 4px rgba(183, 110, 121, 0.2)';
        
        // Create buttons container with smooth transitions
        const valentineButtons = document.createElement('div');
        valentineButtons.style.display = 'flex';
        valentineButtons.style.justifyContent = 'center';
        valentineButtons.style.gap = '30px';
        valentineButtons.style.marginTop = '20px';
        valentineButtons.style.transition = 'all 0.5s ease';
        
        // Create YES button
        const valentineYesButton = document.createElement('button');
        valentineYesButton.textContent = 'YES';
        valentineYesButton.style.padding = '12px 35px';
        valentineYesButton.style.fontSize = '1.3rem';
        valentineYesButton.style.background = '#B76E79';
        valentineYesButton.style.color = 'white';
        valentineYesButton.style.border = '2px solid #B76E79';
        valentineYesButton.style.borderRadius = '15px';
        valentineYesButton.style.cursor = 'pointer';
        valentineYesButton.style.fontFamily = "'Comic Neue', cursive";
        valentineYesButton.style.fontWeight = 'bold';
        valentineYesButton.style.transition = 'all 0.3s ease';
        valentineYesButton.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
        valentineYesButton.style.minWidth = '120px';
        
        // Create NO button
        const valentineNoButton = document.createElement('button');
        valentineNoButton.textContent = 'NO';
        valentineNoButton.style.padding = '12px 35px';
        valentineNoButton.style.fontSize = '1.3rem';
        valentineNoButton.style.background = '#B76E79';
        valentineNoButton.style.color = 'white';
        valentineNoButton.style.border = '2px solid #B76E79';
        valentineNoButton.style.borderRadius = '15px';
        valentineNoButton.style.cursor = 'pointer';
        valentineNoButton.style.fontFamily = "'Comic Neue', cursive";
        valentineNoButton.style.fontWeight = 'bold';
        valentineNoButton.style.transition = 'all 0.3s ease';
        valentineNoButton.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
        valentineNoButton.style.minWidth = '120px';
        
        // Add hover effects
        addButtonHoverEffect(valentineYesButton);
        addButtonHoverEffect(valentineNoButton);
        
        // YES button click
        valentineYesButton.addEventListener('click', function() {
            valentineBox.innerHTML = '';
            
            const surpriseMessage = document.createElement('h1');
            surpriseMessage.textContent = "Wait... you chose me? I honestly didn't see that coming 😏 🖤";
            surpriseMessage.style.fontFamily = "'Comic Neue', cursive";
            surpriseMessage.style.fontSize = '1.8rem';
            surpriseMessage.style.color = '#B76E79';
            surpriseMessage.style.lineHeight = '1.5';
            surpriseMessage.style.marginBottom = '40px';
            surpriseMessage.style.padding = '20px';
            
            const surpriseButtons = document.createElement('div');
            surpriseButtons.style.display = 'flex';
            surpriseButtons.style.justifyContent = 'center';
            surpriseButtons.style.gap = '30px';
            surpriseButtons.style.marginTop = '20px';
            
            const surpriseBackButton = document.createElement('button');
            surpriseBackButton.textContent = 'Go Back';
            surpriseBackButton.style.padding = '12px 35px';
            surpriseBackButton.style.fontSize = '1.3rem';
            surpriseBackButton.style.background = '#B76E79';
            surpriseBackButton.style.color = 'white';
            surpriseBackButton.style.border = '2px solid #B76E79';
            surpriseBackButton.style.borderRadius = '15px';
            surpriseBackButton.style.cursor = 'pointer';
            surpriseBackButton.style.fontFamily = "'Comic Neue', cursive";
            surpriseBackButton.style.fontWeight = 'bold';
            surpriseBackButton.style.transition = 'all 0.3s ease';
            surpriseBackButton.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
            surpriseBackButton.style.minWidth = '120px';
            
            const surpriseNextButton = document.createElement('button');
            surpriseNextButton.textContent = 'Next';
            surpriseNextButton.style.padding = '12px 35px';
            surpriseNextButton.style.fontSize = '1.3rem';
            surpriseNextButton.style.background = '#B76E79';
            surpriseNextButton.style.color = 'white';
            surpriseNextButton.style.border = '2px solid #B76E79';
            surpriseNextButton.style.borderRadius = '15px';
            surpriseNextButton.style.cursor = 'pointer';
            surpriseNextButton.style.fontFamily = "'Comic Neue', cursive";
            surpriseNextButton.style.fontWeight = 'bold';
            surpriseNextButton.style.transition = 'all 0.3s ease';
            surpriseNextButton.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
            surpriseNextButton.style.minWidth = '120px';
            
            addButtonHoverEffect(surpriseBackButton);
            addButtonHoverEffect(surpriseNextButton);
            
            // Go Back button - go to Valentine scene
            surpriseBackButton.addEventListener('click', function() {
                createValentineScene();
            });
            
            // Next button - go to gift boxes scene
            surpriseNextButton.addEventListener('click', function() {
                createGiftBoxesScene();
            });
            
            surpriseButtons.appendChild(surpriseBackButton);
            surpriseButtons.appendChild(surpriseNextButton);
            valentineBox.appendChild(surpriseMessage);
            valentineBox.appendChild(surpriseButtons);
        });
        
        // NO button - make it run away SMOOTHLY
        valentineNoButton.addEventListener('mouseover', function() {
            const x = Math.random() * (window.innerWidth - this.offsetWidth - 100) + 50;
            const y = Math.random() * (window.innerHeight - this.offsetHeight - 100) + 50;
            
            // Smooth transition for NO button
            this.style.transition = 'all 0.5s ease';
            this.style.position = 'fixed';
            this.style.left = `${x}px`;
            this.style.top = `${y}px`;
            this.style.zIndex = '1000';
            
            // SMOOTH VISIBLE ALIGNMENT for YES button
            valentineYesButton.style.transition = 'all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)';
            valentineYesButton.style.transform = 'translateX(calc(50% - 60px)) scale(1.05)';
            
            // Smooth transition for buttons container
            valentineButtons.style.transition = 'all 0.7s ease';
            valentineButtons.style.justifyContent = 'center';
        });
        
        // When NO button leaves, reset YES button smoothly
        valentineNoButton.addEventListener('mouseleave', function() {
            // Reset YES button position smoothly when NO is no longer hovered
            setTimeout(() => {
                valentineYesButton.style.transition = 'all 0.5s ease';
                valentineYesButton.style.transform = 'translateX(0) scale(1)';
            }, 300);
        });
        
        // Add buttons
        valentineButtons.appendChild(valentineYesButton);
        valentineButtons.appendChild(valentineNoButton);
        valentineBox.appendChild(valentineMessage);
        valentineBox.appendChild(valentineButtons);
        document.body.appendChild(valentineBox);
    }
    
    // Function to create gift boxes scene
    function createGiftBoxesScene() {
        document.body.innerHTML = '';
        
        // Set background
        document.body.style.background = 'linear-gradient(135deg, #fff0f5 0%, #ffe4e8 50%, #ffd6d9 100%)';
        document.body.style.display = 'flex';
        document.body.style.flexDirection = 'column';
        document.body.style.justifyContent = 'center';
        document.body.style.alignItems = 'center';
        document.body.style.minHeight = '100vh';
        document.body.style.fontFamily = 'Arial, sans-serif';
        
        // Create title
        const title = document.createElement('h1');
        title.textContent = "Pick a gift my cute lil sonali! 💝";
        title.style.fontFamily = "'Dancing Script', cursive";
        title.style.fontSize = '2.8rem';
        title.style.fontWeight = 'bold';
        title.style.color = '#B76E79';
        title.style.marginBottom = '50px';
        title.style.textShadow = '2px 2px 4px rgba(183, 110, 121, 0.2)';
        title.style.opacity = '0';
        title.style.transition = 'opacity 1s ease';
        
        // Create gift boxes container
        const giftsContainer = document.createElement('div');
        giftsContainer.style.display = 'flex';
        giftsContainer.style.justifyContent = 'center';
        giftsContainer.style.gap = '60px';
        giftsContainer.style.flexWrap = 'wrap';
        giftsContainer.style.maxWidth = '900px';
        giftsContainer.style.padding = '20px';
        
        // Create 3 gift boxes with your SVG
        const giftBoxes = [];
        
        // Your SVG Code (Embedded Directly)
        const giftSVG = `<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="512" x="0" y="0" viewBox="0 0 512 512" style="enable-background:new 0 0 512 512" xml:space="preserve" class=""><g><path d="M39.577 207.906h432.845v296.579H39.577z" style="" fill="#ff97a4" data-original="#ff97a4" class=""></path><path d="M472.423 207.906H39.577v296.579H71.64V231.953h400.783z" style="" fill="#ff7d8d" data-original="#ff7d8d" class=""></path><circle cx="280.047" cy="223.937" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><circle cx="376.235" cy="223.937" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><path d="M472.423 207.906c-8.853 0-16.031 7.178-16.031 16.031s7.178 16.031 16.031 16.031c.339 0 .668-.03 1.002-.051v-31.961c-.334-.02-.664-.05-1.002-.05z" style="" fill="#fe5578" data-original="#fe5578" class=""></path><circle cx="183.859" cy="223.937" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><circle cx="87.671" cy="223.937" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><circle cx="280.047" cy="384.25" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><circle cx="376.235" cy="384.25" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><path d="M472.423 368.219c-8.853 0-16.031 7.178-16.031 16.031s7.178 16.031 16.031 16.031c.339 0 .668-.03 1.002-.051v-31.961c-.334-.02-.664-.05-1.002-.05z" style="" fill="#fe5578" data-original="#fe5578" class=""></path><circle cx="183.859" cy="384.25" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><circle cx="87.671" cy="384.25" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><circle cx="231.953" cy="464.407" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><circle cx="328.141" cy="464.407" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><circle cx="424.329" cy="464.407" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><circle cx="135.765" cy="464.407" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><path d="M39.577 448.376v32.063c8.853 0 16.031-7.178 16.031-16.031s-7.177-16.032-16.031-16.032z" style="" fill="#fe5578" data-original="#fe5578" class=""></path><circle cx="231.953" cy="303.092" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><circle cx="424.329" cy="303.092" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><circle cx="135.765" cy="303.092" r="16.031" style="" fill="#fe5578" data-original="#fe5578" class=""></circle><path d="M39.577 287.061v32.063c8.853 0 16.031-7.178 16.031-16.031.001-8.854-7.177-16.032-16.031-16.032zM15.53 119.734h480.939v88.172H15.53z" style="" fill="#fe5578" data-original="#fe5578" class=""></path><path d="M15.53 119.734h32.063v88.172H15.53z" style="" fill="#fe3f67" data-original="#fe3f67"></path><path d="m352.188 264.016-80.157 56.11v144.282h160.313V320.125l-80.156-56.109zm0 72.141c-8.853 0-16.031-7.178-16.031-16.031s7.178-16.031 16.031-16.031 16.031 7.178 16.031 16.031-7.178 16.031-16.031 16.031z" style="" fill="#efecf1" data-original="#efecf1" class=""></path><path d="m296.078 328.141 73.859-51.701-17.749-12.424-80.157 56.109v144.282h24.047z" style="" fill="#e0dae3" data-original="#e0dae3" class=""></path><path d="M352.188 373.53c-28.597-31.774-54.016 0-41.306 25.419s41.306 34.951 41.306 34.951 28.597-9.533 41.306-34.951c12.709-25.419-12.709-57.194-41.306-25.419z" style="" fill="#fe5578" data-original="#fe5578" class=""></path><path d="M496.47 112.219H317.143c30.388-7.011 62.822-15.493 72.936-21.765 10.804-6.699 18.354-17.204 21.259-29.58 2.903-12.376.814-25.143-5.885-35.947-6.698-10.804-17.203-18.353-29.579-21.257-12.376-2.905-25.142-.814-35.947 5.884-12.59 7.805-43.628 45.054-65.854 72.829 6.582-19.917 13.488-42.741 13.488-50.822C287.562 14.159 273.403 0 256 0s-31.562 14.159-31.562 31.562c0 8.081 6.906 30.905 13.488 50.821-22.225-27.774-53.264-65.024-65.854-72.829C161.268 2.856 148.5.766 136.125 3.67c-12.377 2.904-22.882 10.453-29.579 21.258-6.699 10.805-8.788 23.571-5.885 35.947 2.904 12.376 10.454 22.881 21.259 29.58 10.115 6.27 42.548 14.754 72.936 21.765H15.53a7.515 7.515 0 0 0-7.515 7.515v88.172a7.515 7.515 0 0 0 7.515 7.515h16.532v40.579a7.515 7.515 0 1 0 15.03 0v-40.578h297.581v44.682l-76.951 53.865a7.514 7.514 0 0 0-3.205 6.156v144.282a7.515 7.515 0 0 0 7.515 7.515h160.313a7.515 7.515 0 0 0 7.515-7.515V320.124a7.514 7.514 0 0 0-3.205-6.156l-76.951-53.865v-44.682h105.205v281.55H47.092V293.072a7.515 7.515 0 1 0-15.03 0v211.413A7.515 7.515 0 0 0 39.577 512h432.845a7.515 7.515 0 0 0 7.515-7.515V215.421h16.532a7.515 7.515 0 0 0 7.515-7.515v-88.172a7.514 7.514 0 0 0-7.514-7.515zm-144.282 199.39c4.696 0 8.517 3.82 8.517 8.517 0 4.696-3.82 8.517-8.517 8.517-4.696 0-8.517-3.82-8.517-8.517 0-4.697 3.821-8.517 8.517-8.517zm72.642 12.429v132.854H279.546V324.038l65.127-45.589v19.368c-9.308 3.144-16.031 11.953-16.031 22.31 0 12.983 10.563 23.546 23.546 23.546s23.546-10.563 23.546-23.546c0-10.356-6.723-19.165-16.031-22.31v-19.368l65.127 45.589zm-76.984-301.71c11.791-7.31 27.414-6.232 38.054 2.682 6.563 5.498 10.805 13.578 11.555 22.109.682 7.764-1.503 15.711-6.082 22.02a32.677 32.677 0 0 1-9.213 8.542c-11.138 6.905-64.862 19.584-107.8 28.516 27.098-34.485 62.348-76.964 73.486-83.869zM256 15.029c9.116 0 16.532 7.416 16.532 16.532 0 6.667-8.467 33.684-16.532 57.379-8.066-23.693-16.532-50.71-16.532-57.379 0-9.115 7.416-16.532 16.532-16.532zM115.293 57.442c-1.986-8.468-.557-17.203 4.027-24.596 6.971-11.243 20.458-17.271 33.5-14.898a32.642 32.642 0 0 1 11.333 4.38c11.139 6.905 46.39 49.385 73.486 83.87-42.937-8.931-96.66-21.609-107.8-28.516-7.393-4.584-12.558-11.771-14.546-20.24zM23.045 200.391v-73.143h321.628v73.143H23.045zm465.91 0H359.703v-73.143h129.252v73.143z" fill="#000000" opacity="1" data-original="#000000" class=""></path><path d="M313.569 357.237c-13.361 9.106-17.493 28.904-9.409 45.073 13.942 27.882 44.363 38.29 45.651 38.72a7.522 7.522 0 0 0 4.754 0c1.288-.43 31.708-10.837 45.651-38.72 8.084-16.169 3.952-35.967-9.409-45.073-9.088-6.195-23.542-7.424-38.618 5.737-15.079-13.162-29.531-11.932-38.62-5.737zm68.774 12.419c6.24 4.253 9.708 15.377 4.431 25.932-9.102 18.203-27.945 27.458-34.585 30.251-6.656-2.801-25.488-12.055-34.587-30.25-5.278-10.556-1.81-21.679 4.431-25.933a11.013 11.013 0 0 1 6.319-1.948c5.476 0 11.829 3.714 18.25 10.848a7.516 7.516 0 0 0 11.172 0c9.091-10.102 18.046-13.345 24.569-8.9z" fill="#000000" opacity="1" data-original="#000000" class=""></path></g></svg>`;

        for (let i = 0; i < 3; i++) {
            const giftBox = document.createElement('div');
            giftBox.className = 'gift-box';
            giftBox.style.width = '220px';
            giftBox.style.height = '250px';
            giftBox.style.position = 'relative';
            giftBox.style.opacity = '0';
            giftBox.style.transform = 'scale(0.8) translateY(20px)';
            giftBox.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            giftBox.style.cursor = 'pointer';
            giftBox.style.display = 'flex';
            giftBox.style.flexDirection = 'column';
            giftBox.style.alignItems = 'center';
            giftBox.style.justifyContent = 'center';
            
            // Create image container
            const imageContainer = document.createElement('div');
            imageContainer.style.width = '200px';
            imageContainer.style.height = '200px';
            imageContainer.style.borderRadius = '20px';
            imageContainer.style.overflow = 'hidden';
            imageContainer.style.boxShadow = '0 15px 35px rgba(183, 110, 121, 0.4)';
            imageContainer.style.border = '4px solid #B76E79';
            imageContainer.style.background = '#fff';
            imageContainer.style.display = 'flex';
            imageContainer.style.alignItems = 'center';
            imageContainer.style.justifyContent = 'center';
            imageContainer.style.transition = 'all 0.3s ease';
            
            // Add the SVG directly
            imageContainer.innerHTML = giftSVG;
            
            // Style the SVG to fit
            const svgElement = imageContainer.querySelector('svg');
            svgElement.style.width = '160px';
            svgElement.style.height = '160px';
            
            // Add hover effect (COOL hover effects)
            giftBox.addEventListener('mouseenter', function() {
                imageContainer.style.transform = 'scale(1.08) translateY(-10px) rotate(2deg)';
                imageContainer.style.boxShadow = '0 25px 50px rgba(255, 107, 157, 0.6), 0 0 30px rgba(255, 0, 102, 0.4)';
                svgElement.style.transform = 'scale(1.1) rotate(-2deg)';
                svgElement.style.filter = 'brightness(1.2)';
            });
            
            giftBox.addEventListener('mouseleave', function() {
                imageContainer.style.transform = 'scale(1) translateY(0) rotate(0deg)';
                imageContainer.style.boxShadow = '0 15px 35px rgba(183, 110, 121, 0.4)';
                svgElement.style.transform = 'scale(1) rotate(0deg)';
                svgElement.style.filter = 'brightness(1)';
            });
            
            // Assemble the gift box (NO TEXT UNDERNEATH)
            giftBox.appendChild(imageContainer);
            
            giftBoxes.push(giftBox);
            giftsContainer.appendChild(giftBox);
        }
        
        // Add everything to body (NO NAVIGATION BUTTONS)
        document.body.appendChild(title);
        document.body.appendChild(giftsContainer);
        
        // Animate elements in with delay
        setTimeout(() => {
            title.style.opacity = '1';
        }, 300);
        
        // Animate gift boxes one by one with pop-in effect
        giftBoxes.forEach((box, index) => {
            setTimeout(() => {
                box.style.opacity = '1';
                box.style.transform = 'scale(1) translateY(0)';
                
                // Add pop-in effect
                setTimeout(() => {
                    box.style.transform = 'scale(1.05) translateY(-5px)';
                    setTimeout(() => {
                        box.style.transform = 'scale(1) translateY(0)';
                    }, 150);
                }, 100);
            }, 500 + (index * 300)); // 300ms delay between each
        });
        
        // ADD THE GIFT SELECTION LOGIC HERE
        let giftSelected = false;
        
        // Function to show message box after gift selection
        function showMessageBoxAfterGift() {
            // Create the rectangular box
            const messageBox = document.createElement('div');
            messageBox.style.background = 'white';
            messageBox.style.padding = '40px';
            messageBox.style.borderRadius = '25px';
            messageBox.style.border = '2px solid #B76E79';
            messageBox.style.boxShadow = '0 0 15px rgba(183, 110, 121, 0.5), 0 10px 30px rgba(255, 107, 107, 0.2), 0 5px 15px rgba(255, 182, 193, 0.3)';
            messageBox.style.textAlign = 'center';
            messageBox.style.maxWidth = '500px';
            messageBox.style.margin = '20px';
            messageBox.style.transition = 'all 0.3s ease';
            messageBox.style.opacity = '0';
            messageBox.style.transform = 'translateY(20px)';
            
            // Add message
            const message = document.createElement('h1');
            message.textContent = "Going back isn't allowed 🙈 All three gifts are the same... I set it up just for fun, like how I mocked you for fun baby 😏";
            message.style.fontFamily = "'Comic Neue', cursive";
            message.style.fontSize = '1.8rem';
            message.style.color = '#B76E79';
            message.style.lineHeight = '1.5';
            message.style.marginBottom = '40px';
            
            // Create Next button
            const nextButton = document.createElement('button');
            nextButton.textContent = 'Next';
            nextButton.style.padding = '12px 35px';
            nextButton.style.fontSize = '1.3rem';
            nextButton.style.background = '#B76E79';
            nextButton.style.color = 'white';
            nextButton.style.border = '2px solid #B76E79';
            nextButton.style.borderRadius = '15px';
            nextButton.style.cursor = 'pointer';
            nextButton.style.fontFamily = "'Comic Neue', cursive";
            nextButton.style.fontWeight = 'bold';
            nextButton.style.transition = 'all 0.3s ease';
            nextButton.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
            nextButton.style.minWidth = '120px';
            
            addButtonHoverEffect(nextButton);
            
            // Next button click - show game invitation
            nextButton.addEventListener('click', function() {
                messageBox.innerHTML = '';
                
                const gameInvitation = document.createElement('h1');
                gameInvitation.textContent = "Is my lovely bunny ready to play a game?";
                gameInvitation.style.fontFamily = "'Dancing Script', cursive";
                gameInvitation.style.fontSize = '2.5rem';
                gameInvitation.style.fontWeight = 'bold';
                gameInvitation.style.color = '#B76E79';
                gameInvitation.style.lineHeight = '1.5';
                gameInvitation.style.marginBottom = '40px';
                gameInvitation.style.textShadow = '2px 2px 4px rgba(183, 110, 121, 0.2)';
                
                const gameNextButton = document.createElement('button');
                gameNextButton.textContent = 'Next';
                gameNextButton.style.padding = '12px 35px';
                gameNextButton.style.fontSize = '1.3rem';
                gameNextButton.style.background = '#B76E79';
                gameNextButton.style.color = 'white';
                gameNextButton.style.border = '2px solid #B76E79';
                gameNextButton.style.borderRadius = '15px';
                gameNextButton.style.cursor = 'pointer';
                gameNextButton.style.fontFamily = "'Comic Neue', cursive";
                gameNextButton.style.fontWeight = 'bold';
                gameNextButton.style.transition = 'all 0.3s ease';
                gameNextButton.style.boxShadow = '0 5px 15px rgba(183, 110, 121, 0.3)';
                gameNextButton.style.minWidth = '120px';
                
                addButtonHoverEffect(gameNextButton);
                
                gameNextButton.addEventListener('click', function() {
                    createMoonPoppingGame();
                });
                
                messageBox.appendChild(gameInvitation);
                messageBox.appendChild(gameNextButton);
            });
            
            messageBox.appendChild(message);
            messageBox.appendChild(nextButton);
            document.body.appendChild(messageBox);
            
            // Animate the box in
            setTimeout(() => {
                messageBox.style.opacity = '1';
                messageBox.style.transform = 'translateY(0)';
            }, 100);
        }
        
        // Add click event to each gift box
        giftBoxes.forEach((box, index) => {
            box.addEventListener('click', function() {
                if (!giftSelected) {
                    giftSelected = true;
                    
                    // 1. Make everything else disappear
                    title.style.transition = 'all 0.8s ease';
                    title.style.opacity = '0';
                    title.style.transform = 'translateY(-50px)';
                    
                    giftsContainer.style.transition = 'all 0.8s ease';
                    giftsContainer.style.opacity = '0';
                    giftsContainer.style.transform = 'scale(0.8)';
                    
                    // Make other gifts disappear
                    giftBoxes.forEach((otherBox, otherIndex) => {
                        if (otherIndex !== index) {
                            otherBox.style.transition = 'all 0.8s ease';
                            otherBox.style.opacity = '0';
                            otherBox.style.transform = 'scale(0.5)';
                        }
                    });
                    
                    // Make chosen gift grow and center
                    this.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
                    this.style.transform = 'scale(1.3)';
                    this.style.position = 'fixed';
                    this.style.top = '50%';
                    this.style.left = '50%';
                    this.style.transform = 'translate(-50%, -50%) scale(1.3)';
                    this.style.zIndex = '1000';
                    
                    // Wait for animations then show message box
                    setTimeout(() => {
                        // Remove everything except the chosen gift
                        title.style.display = 'none';
                        giftsContainer.style.display = 'none';
                        
                        // Show message box
                        showMessageBoxAfterGift();
                        
                        // Make chosen gift smaller and move to corner
                        setTimeout(() => {
                            this.style.transform = 'translate(-50%, -50%) scale(0.8)';
                            this.style.top = '80px';
                            this.style.left = '80px';
                        }, 500);
                    }, 1000);
                }
            });
        });
    }
    
    // Function to create moon popping game - EASIER VERSION
    function createMoonPoppingGame() {
        document.body.innerHTML = '';
        
        // Set background - Night theme
        document.body.style.background = 'linear-gradient(135deg, #0a0a2a 0%, #1a1a3a 50%, #2a2a4a 100%)';
        document.body.style.minHeight = '100vh';
        document.body.style.fontFamily = 'Arial, sans-serif';
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'relative';
        document.body.style.color = '#e6e6ff';
        
        // Add stars background
        for (let i = 0; i < 60; i++) {
            const star = document.createElement('div');
            star.style.position = 'fixed';
            star.style.width = Math.random() * 3 + 1 + 'px';
            star.style.height = star.style.width;
            star.style.background = 'white';
            star.style.borderRadius = '50%';
            star.style.left = Math.random() * 100 + 'vw';
            star.style.top = Math.random() * 100 + 'vh';
            star.style.opacity = Math.random() * 0.8 + 0.2;
            star.style.zIndex = '1';
            star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite alternate`;
            document.body.appendChild(star);
        }
        
        // Create game container
        const gameContainer = document.createElement('div');
        gameContainer.style.width = '100%';
        gameContainer.style.height = '100vh';
        gameContainer.style.position = 'relative';
        gameContainer.style.zIndex = '2';
        
        // Create score board with night theme
        const scoreBoard = document.createElement('div');
        scoreBoard.style.position = 'fixed';
        scoreBoard.style.top = '15px';
        scoreBoard.style.left = '50%';
        scoreBoard.style.transform = 'translateX(-50%)';
        scoreBoard.style.background = 'rgba(26, 26, 46, 0.95)';
        scoreBoard.style.padding = '12px 25px';
        scoreBoard.style.borderRadius = '15px';
        scoreBoard.style.border = '2px solid #8a8aff';
        scoreBoard.style.boxShadow = '0 5px 15px rgba(138, 138, 255, 0.3)';
        scoreBoard.style.zIndex = '1000';
        scoreBoard.style.textAlign = 'center';
        scoreBoard.style.backdropFilter = 'blur(5px)';
        scoreBoard.style.color = '#e6e6ff';
        
        const scoreTitle = document.createElement('h2');
        scoreTitle.textContent = '🌙 POP THE MOONS! 🌙';
        scoreTitle.style.fontFamily = "'Comic Neue', cursive";
        scoreTitle.style.color = '#8a8aff';
        scoreTitle.style.margin = '0 0 8px 0';
        scoreTitle.style.fontSize = '1.4rem';
        scoreTitle.style.textShadow = '0 0 10px rgba(138, 138, 255, 0.5)';
        
        const scoreDisplay = document.createElement('div');
        scoreDisplay.style.display = 'flex';
        scoreDisplay.style.justifyContent = 'center';
        scoreDisplay.style.alignItems = 'center';
        scoreDisplay.style.gap = '25px';
        
        const currentScore = document.createElement('div');
        currentScore.id = 'current-score';
        currentScore.textContent = '🌕 Moons: 0';
        currentScore.style.fontSize = '1.3rem';
        currentScore.style.color = '#e6e6ff';
        currentScore.style.fontWeight = 'bold';
        currentScore.style.fontFamily = "'Comic Neue', cursive";
        
        const targetScore = document.createElement('div');
        targetScore.textContent = '🎯 Target: 30';
        targetScore.style.fontSize = '1.3rem';
        targetScore.style.color = '#e6e6ff';
        targetScore.style.fontWeight = 'bold';
        targetScore.style.fontFamily = "'Comic Neue', cursive";
        
        scoreDisplay.appendChild(currentScore);
        scoreDisplay.appendChild(targetScore);
        scoreBoard.appendChild(scoreTitle);
        scoreBoard.appendChild(scoreDisplay);
        
        // Progress bar with moon colors
        const progressContainer = document.createElement('div');
        progressContainer.style.width = '100%';
        progressContainer.style.height = '8px';
        progressContainer.style.background = 'rgba(138, 138, 255, 0.2)';
        progressContainer.style.borderRadius = '4px';
        progressContainer.style.marginTop = '12px';
        progressContainer.style.overflow = 'hidden';
        
        const progressBar = document.createElement('div');
        progressBar.id = 'progress-bar';
        progressBar.style.width = '0%';
        progressBar.style.height = '100%';
        progressBar.style.background = 'linear-gradient(90deg, #8a8aff, #4a4aff)';
        progressBar.style.borderRadius = '4px';
        progressBar.style.transition = 'width 0.3s ease';
        
        progressContainer.appendChild(progressBar);
        scoreBoard.appendChild(progressContainer);
        
        // Game instructions
        const instructions = document.createElement('div');
        instructions.style.position = 'fixed';
        instructions.style.bottom = '15px';
        instructions.style.left = '50%';
        instructions.style.transform = 'translateX(-50%)';
        instructions.style.background = 'rgba(26, 26, 46, 0.95)';
        instructions.style.padding = '10px 20px';
        instructions.style.borderRadius = '12px';
        instructions.style.border = '2px solid #8a8aff';
        instructions.style.fontFamily = "'Comic Neue', cursive";
        instructions.style.color = '#e6e6ff';
        instructions.style.fontSize = '1.1rem';
        instructions.style.zIndex = '1000';
        instructions.style.backdropFilter = 'blur(5px)';
        instructions.style.boxShadow = '0 5px 15px rgba(138, 138, 255, 0.3)';
        instructions.textContent = '🌙 Click the floating moons! Pop 30 to win! 🌙';
        
        // Add CSS for animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes twinkle {
                0%, 100% { opacity: 0.2; }
                50% { opacity: 1; }
            }
            
            @keyframes moonFloat {
                0% { transform: translateY(0) rotate(0deg); }
                50% { transform: translateY(-10px) rotate(5deg); }
                100% { transform: translateY(0) rotate(0deg); }
            }
        `;
        document.head.appendChild(style);
        
        // Add elements to body
        document.body.appendChild(scoreBoard);
        document.body.appendChild(instructions);
        document.body.appendChild(gameContainer);
        
        // Game variables
        let score = 0;
        const target = 30;
        let gameActive = true;
        
        // Function to create a moon - MUCH EASIER VERSION
        function createMoon() {
            if (!gameActive) return;
            
            const moon = document.createElement('div');
            
            // Random moon phase
            const moonPhases = ['🌕', '🌖', '🌗', '🌘', '🌑', '🌒', '🌓', '🌔'];
            const randomPhase = moonPhases[Math.floor(Math.random() * moonPhases.length)];
            moon.innerHTML = randomPhase;
            
            // MUCH BIGGER AND SLOWER
            moon.style.position = 'absolute';
            moon.style.fontSize = Math.random() * 50 + 70 + 'px'; // 70-120px (MUCH BIGGER!)
            moon.style.left = Math.random() * (window.innerWidth - 150) + 'px';
            moon.style.bottom = '-150px';
            moon.style.cursor = 'pointer';
            moon.style.zIndex = '100';
            moon.style.userSelect = 'none';
            moon.style.opacity = '0.95';
            moon.style.transition = 'transform 0.3s, opacity 0.5s';
            moon.style.filter = 'drop-shadow(0 0 20px rgba(255, 255, 200, 0.7))';
            
            // MUCH SLOWER SPEED - 8-12 seconds to top
            const speed = Math.random() * 4 + 8;
            
            // Floating animation - slower and more predictable
            const animation = moon.animate([
                { 
                    transform: 'translateY(0) scale(0.8)', 
                    opacity: 0 
                },
                { 
                    transform: 'translateY(-100px) scale(1)', 
                    opacity: 0.95 
                },
                { 
                    transform: `translateY(-${window.innerHeight}px) scale(0.9)`, 
                    opacity: 0 
                }
            ], {
                duration: speed * 1000,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            });
            
            // Click to pop
            moon.addEventListener('click', function() {
                if (!gameActive) return;
                
                // Stop the floating animation
                animation.cancel();
                
                // Pop animation
                this.style.transform = 'scale(1.8)';
                this.style.opacity = '0';
                this.style.filter = 'drop-shadow(0 0 40px rgba(255, 255, 200, 0.9))';
                
                // Create mini stars explosion
                createMiniStars(this.getBoundingClientRect().left + 60, this.getBoundingClientRect().top + 60);
                
                // Remove after animation
                setTimeout(() => {
                    if (this.parentNode) {
                        this.parentNode.removeChild(this);
                    }
                }, 400);
                
                // Increase score
                score++;
                currentScore.textContent = `🌕 Moons: ${score}`;
                
                // Update progress bar
                const progressPercent = (score / target) * 100;
                progressBar.style.width = `${progressPercent}%`;
                
                // Play sound
                playPopSound();
                
                // Check win condition
                if (score >= target) {
                    gameActive = false;
                    setTimeout(showCongratulation, 800);
                }
            });
            
            // Remove moon when it reaches top
            setTimeout(() => {
                if (moon.parentNode && gameActive) {
                    moon.parentNode.removeChild(moon);
                }
            }, speed * 1000);
            
            gameContainer.appendChild(moon);
            return moon;
        }
        
        // Function to create mini stars explosion
        function createMiniStars(x, y) {
            const starSymbols = ['⭐', '🌟', '✨', '💫'];
            
            for (let i = 0; i < 4; i++) {
                const miniStar = document.createElement('div');
                miniStar.innerHTML = starSymbols[Math.floor(Math.random() * starSymbols.length)];
                miniStar.style.position = 'fixed';
                miniStar.style.left = x + 'px';
                miniStar.style.top = y + 'px';
                miniStar.style.fontSize = '25px';
                miniStar.style.zIndex = '999';
                miniStar.style.opacity = '1';
                miniStar.style.pointerEvents = 'none';
                miniStar.style.userSelect = 'none';
                
                document.body.appendChild(miniStar);
                
                // Random direction explosion
                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 80 + 40;
                const targetX = Math.cos(angle) * distance;
                const targetY = Math.sin(angle) * distance;
                
                // Animate mini star
                miniStar.animate([
                    { 
                        transform: 'translate(0, 0) scale(1)', 
                        opacity: 1 
                    },
                    { 
                        transform: `translate(${targetX}px, ${targetY}px) scale(0.3)`, 
                        opacity: 0 
                    }
                ], {
                    duration: 600,
                    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
                });
                
                // Remove after animation
                setTimeout(() => {
                    if (miniStar.parentNode) {
                        miniStar.parentNode.removeChild(miniStar);
                    }
                }, 600);
            }
        }
        
        // Function to play pop sound
        function playPopSound() {
            try {
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.value = 523.25;
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.3);
            } catch (e) {
                // Audio not supported
            }
        }
        
        // Function to show congratulation - SMALLER VERSION
        function showCongratulation() {
            // Fade out game elements
            scoreBoard.style.transition = 'all 0.8s ease';
            scoreBoard.style.opacity = '0';
            scoreBoard.style.transform = 'translateX(-50%) translateY(-50px)';
            
            instructions.style.transition = 'all 0.8s ease';
            instructions.style.opacity = '0';
            instructions.style.transform = 'translateX(-50%) translateY(50px)';
            
            // Clear moons
            const moons = gameContainer.querySelectorAll('div');
            moons.forEach(moon => {
                moon.style.transition = 'all 0.5s ease';
                moon.style.opacity = '0';
                moon.style.transform = 'scale(0)';
            });
            
            // Wait for fade out, then show congratulation
            setTimeout(() => {
                document.body.innerHTML = '';
                
                // Set background
                document.body.style.background = 'linear-gradient(135deg, #fff0f5 0%, #ffe4e8 50%, #ffd6d9 100%)';
                document.body.style.display = 'flex';
                document.body.style.flexDirection = 'column';
                document.body.style.justifyContent = 'center';
                document.body.style.alignItems = 'center';
                document.body.style.minHeight = '100vh';
                document.body.style.fontFamily = 'Arial, sans-serif';
                document.body.style.padding = '15px';
                document.body.style.textAlign = 'center';
                document.body.style.overflow = 'auto';
                
                // Create congratulation box - SMALLER
                const congratsBox = document.createElement('div');
                congratsBox.style.background = 'white';
                congratsBox.style.padding = '30px 25px';
                congratsBox.style.borderRadius = '20px';
                congratsBox.style.border = '3px solid #B76E79';
                congratsBox.style.boxShadow = '0 15px 30px rgba(183, 110, 121, 0.4)';
                congratsBox.style.maxWidth = '500px';
                congratsBox.style.width = '90%';
                congratsBox.style.opacity = '0';
                congratsBox.style.transform = 'translateY(30px)';
                congratsBox.style.transition = 'all 0.8s ease';
                congratsBox.style.marginTop = '20px';
                
                // Main title - SMALLER
                const title = document.createElement('h1');
                title.textContent = '🎉 CONGRATULATIONS! 🎉';
                title.style.fontFamily = "'Dancing Script', cursive";
                title.style.fontSize = '2.2rem';
                title.style.color = '#B76E79';
                title.style.marginBottom = '15px';
                title.style.textShadow = '2px 2px 4px rgba(183, 110, 121, 0.3)';
                
                // Message - SMALLER
                const message = document.createElement('p');
                message.innerHTML = 'WOW! You popped <strong style="color: #B76E79; font-size: 1.5rem;">30 moons</strong>!';
                message.style.fontSize = '1.3rem';
                message.style.color = '#666';
                message.style.lineHeight = '1.5';
                message.style.marginBottom = '20px';
                message.style.fontFamily = "'Comic Neue', cursive";
                
                // Funny reveal - SMALLER
                const funnyReveal = document.createElement('div');
                funnyReveal.style.background = 'rgba(183, 110, 121, 0.1)';
                funnyReveal.style.padding = '20px 15px';
                funnyReveal.style.borderRadius = '12px';
                funnyReveal.style.marginBottom = '25px';
                funnyReveal.style.borderLeft = '4px solid #B76E79';
                
                const revealText = document.createElement('p');
                revealText.innerHTML = '😏 <strong>OOPS...</strong> 😏<br>You just popped <strong style="color: #B76E79">30 FAKE MOONS</strong>!<br>All that clicking for nothing, baby!';
                revealText.style.fontSize = '1.2rem';
                revealText.style.color = '#B76E79';
                revealText.style.lineHeight = '1.4';
                revealText.style.fontFamily = "'Comic Neue', cursive";
                
                const revealSubtext = document.createElement('p');
                revealSubtext.innerHTML = 'But don\'t worry...<br>To see the <strong>REAL CUTE LIL MOON</strong>...';
                revealSubtext.style.fontSize = '1.1rem';
                revealSubtext.style.color = '#666';
                revealSubtext.style.marginTop = '10px';
                revealSubtext.style.fontFamily = "'Comic Neue', cursive";
                
                funnyReveal.appendChild(revealText);
                funnyReveal.appendChild(revealSubtext);
                
                // QR Code section - SMALLER
                const qrSection = document.createElement('div');
                qrSection.style.marginTop = '20px';
                
                const qrTitle = document.createElement('h2');
                qrTitle.innerHTML = '🌙 <strong>SCAN THIS QR CODE MY LIL CUTIE</strong> 🌙';
                qrTitle.style.fontFamily = "'Comic Neue', cursive";
                qrTitle.style.color = '#B76E79';
                qrTitle.style.fontSize = '1.5rem';
                qrTitle.style.marginBottom = '15px';
                
                // QR Code Container - SMALLER
                const qrContainer = document.createElement('div');
                qrContainer.style.width = '200px';
                qrContainer.style.height = '200px';
                qrContainer.style.background = '#f8f8f8';
                qrContainer.style.borderRadius = '12px';
                qrContainer.style.margin = '0 auto 15px';
                qrContainer.style.border = '2px dashed #B76E79';
                qrContainer.style.display = 'flex';
                qrContainer.style.flexDirection = 'column';
                qrContainer.style.justifyContent = 'center';
                qrContainer.style.alignItems = 'center';
                qrContainer.style.gap = '10px';
                qrContainer.style.padding = '10px';
                qrContainer.style.overflow = 'hidden';
                
                // ⭐⭐⭐ ADD YOUR QR CODE IMAGE HERE ⭐⭐⭐
                // Replace this div with your QR code image
                const qrImage = document.createElement('img');
                qrImage.src = 'https://i.postimg.cc/zBhDLxZz/MY-BABY-1024.png'; // ← CHANGE THIS TO YOUR QR CODE IMAGE URL
                qrImage.alt = 'Scan for surprise!';
                qrImage.style.width = '100%';
                qrImage.style.height = '100%';
                qrImage.style.objectFit = 'contain';
                qrImage.style.borderRadius = '8px';
                
                // Instructions
                const qrInstructions = document.createElement('p');
                qrInstructions.innerHTML = '💖 Scan with your phone camera<br>to see what\'s waiting for you!';
                qrInstructions.style.fontSize = '1.1rem';
                qrInstructions.style.color = '#666';
                qrInstructions.style.marginTop = '10px';
                qrInstructions.style.fontFamily = "'Comic Neue', cursive";
                
                qrContainer.appendChild(qrImage);
                qrSection.appendChild(qrTitle);
                qrSection.appendChild(qrContainer);
                qrSection.appendChild(qrInstructions);
                
                // Final message - SMALLER
                const finalMessage = document.createElement('p');
                finalMessage.innerHTML = 'Hope you enjoyed this little game, my cute lil Sonali! 💝<br>Happy Valentine\'s Day in advance darlingh!';
                finalMessage.style.fontSize = '1.2rem';
                finalMessage.style.color = '#B76E79';
                finalMessage.style.marginTop = '20px';
                finalMessage.style.padding = '15px';
                finalMessage.style.background = 'rgba(183, 110, 121, 0.05)';
                finalMessage.style.borderRadius = '12px';
                finalMessage.style.fontFamily = "'Comic Neue', cursive";
                
                // Assemble the box
                congratsBox.appendChild(title);
                congratsBox.appendChild(message);
                congratsBox.appendChild(funnyReveal);
                congratsBox.appendChild(qrSection);
                congratsBox.appendChild(finalMessage);
                
                document.body.appendChild(congratsBox);
                
                // Animate in
                setTimeout(() => {
                    congratsBox.style.opacity = '1';
                    congratsBox.style.transform = 'translateY(0)';
                }, 100);
                
                // Add a scroll hint if needed
                if (window.innerHeight < 700) {
                    const scrollHint = document.createElement('div');
                    scrollHint.innerHTML = '👇 Scroll down if needed 👇';
                    scrollHint.style.fontSize = '0.9rem';
                    scrollHint.style.color = '#B76E79';
                    scrollHint.style.marginTop = '10px';
                    scrollHint.style.fontFamily = "'Comic Neue', cursive";
                    scrollHint.style.animation = 'bounce 2s infinite';
                    
                    const scrollStyle = document.createElement('style');
                    scrollStyle.textContent = `
                        @keyframes bounce {
                            0%, 100% { transform: translateY(0); }
                            50% { transform: translateY(5px); }
                        }
                    `;
                    document.head.appendChild(scrollStyle);
                    
                    document.body.appendChild(scrollHint);
                }
            }, 1000);
        }
        
        // Start creating moons - SLOWER INTERVAL
        const moonInterval = setInterval(() => {
            if (gameActive) {
                createMoon();
                // Occasionally create 2 moons
                if (Math.random() > 0.85) {
                    setTimeout(() => createMoon(), 800);
                }
            } else {
                clearInterval(moonInterval);
            }
        }, 1800); // 1.8 seconds between moons (slower)
        
        // Create initial moons
        for (let i = 0; i < 3; i++) {
            setTimeout(() => createMoon(), i * 1000);
        }
    }
    
    // Start with main scene
    createMainScene();
});