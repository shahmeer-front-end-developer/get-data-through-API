var input = document.getElementById("username");
var resultDiv = document.getElementById("result");


function getUser() {
  var user = input.value.trim(); 

  if (user === "") {
    resultDiv.innerHTML = "<p class='error'>Please enter a username!</p>";
    return; 
  }

  
  fetch("https://api.github.com/users/" + user)
    .then(function(response) {
     
      if (!response.ok) {
        throw new Error("User not found!");
      }
     
      return response.json();
    })
    .then(function(data) {
    
      var html = "<div class='card'>";
      html += "<img src='" + data.avatar_url + "' alt='Profile Picture'>";
      html += "<h2>" + (data.name || "No Name Available") + "</h2>";
      html += "<p><strong>Username:</strong> " + data.login + "</p>";
      html += "<p><strong>Followers:</strong> " + data.followers + "</p>";
      html += "<p><strong>Repositories:</strong> " + data.public_repos + "</p>";
      html += "<p><strong>Email:</strong> " + (data.email || "Not Public") + "</p>";
      html += "<a href='" + data.html_url + "' target='_blank'>View Profile</a>";
      html += "</div>";

      resultDiv.innerHTML = html;
    })
    .catch(function(error) {
      
      resultDiv.innerHTML = "<p class='error'>" + error.message + "</p>";
    });
}