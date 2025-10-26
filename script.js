// XML data parsing and display
document.addEventListener('DOMContentLoaded', function() {
    // Using Fetch API to get XML data
    fetch('book.xml')
        .then(response => {
            if (!response.ok) {
                throw new Error('XML Fetch error: ' + response.status);
            }
            return response.text();
        })
        .then(xmlText => {
            // Parse XML
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
            
            // Get all book elements
            const books = xmlDoc.getElementsByTagName('book');
            const xmlContainer = document.getElementById('xml-data');
            
            // Clear loading message
            xmlContainer.innerHTML = '';
            
            // Loop through and display book information
            for (let i = 0; i < books.length; i++) {
                const book = books[i];
                const id = book.getAttribute('id');
                const title = book.getElementsByTagName('title')[0].textContent;
                const author = book.getElementsByTagName('author')[0].textContent;
                const price = book.getElementsByTagName('price')[0].textContent;
                
                const bookCard = document.createElement('div');
                bookCard.className = 'card';
                bookCard.innerHTML = `
                    <h3>${title}</h3>
                    <p><span class="highlight">ID:</span> ${id}</p>
                    <p><span class="highlight">Author:</span> ${author}</p>
                    <p><span class="highlight">Price:</span> $${price}</p>
                `;
                
                xmlContainer.appendChild(bookCard);
            }
        })
        .catch(err => {
            console.error('XML Fetch error: ' + err.message);
            document.getElementById('xml-data').innerHTML = '<div class="loading">Error loading book data. Please check console for details.</div>';
        });
    
    // Using Fetch API to get JSON data
    fetch('userProfiles.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('JSON Fetch error: ' + response.status);
            }
            return response.json();
        })
        .then(jsonData => {
            const jsonContainer = document.getElementById('json-data');
            
            // Clear loading message
            jsonContainer.innerHTML = '';
            
            // Loop through and display user information
            jsonData.users.forEach(user => {
                const userCard = document.createElement('div');
                userCard.className = 'card json-card';
                
                const subscriptionClass = user.preferences.subscription ? 'subscribed' : 'not-subscribed';
                const subscriptionText = user.preferences.subscription ? 'Subscribed' : 'Not Subscribed';
                
                userCard.innerHTML = `
                    <h3>${user.firstName} ${user.lastName}</h3>
                    <p><span class="highlight">Email:</span> ${user.email}</p>
                    <p><span class="highlight">Date of Birth:</span> ${user.dateOfBirth}</p>
                    
                    <div class="address">
                        <p><span class="highlight">Address:</span></p>
                        <p>${user.address.street}, ${user.address.city}</p>
                        <p>${user.address.state}, ${user.address.zipCode}</p>
                    </div>
                    
                    <div class="preferences">
                        <p><span class="highlight">Preferences:</span></p>
                        <p>Theme: ${user.preferences.theme}</p>
                        <p>Language: ${user.preferences.language}</p>
                        <p>Notifications: ${user.preferences.notifications ? 'Enabled' : 'Disabled'}</p>
                        <span class="notification ${subscriptionClass}">${subscriptionText}</span>
                    </div>
                `;
                
                jsonContainer.appendChild(userCard);
            });
        })
        .catch(err => {
            console.error('JSON Fetch error: ' + err.message);
            document.getElementById('json-data').innerHTML = '<div class="loading">Error loading user data. Please check console for details.</div>';
        });
});