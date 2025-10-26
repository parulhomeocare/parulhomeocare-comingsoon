document.addEventListener("DOMContentLoaded", function () {
  // Set the date we're counting down to: approximately 2 months from now (Dec 26)
  // *** IMPORTANT: Change the date below to your actual launch date! ***
  const launchDate = new Date("Dec 26, 2025 10:00:00").getTime();

  // Update the countdown every 1 second
  const x = setInterval(function () {
    // Get today's date and time
    const now = new Date().getTime();

    // Find the distance between now and the launch date
    const distance = launchDate - now;

    // Time calculations for days, hours, minutes and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Function to format numbers with leading zeros (e.g., 5 -> 05)
    const formatTime = (time) => String(time).padStart(2, "0");

    // Display the result in the corresponding elements
    document.getElementById("days").innerHTML = formatTime(days);
    document.getElementById("hours").innerHTML = formatTime(hours);
    document.getElementById("minutes").innerHTML = formatTime(minutes);
    document.getElementById("seconds").innerHTML = formatTime(seconds);

    // If the countdown is over, display a message
    if (distance < 0) {
      clearInterval(x);
      document.getElementById("countdown").innerHTML = "WE ARE LIVE!";
      document.getElementById("countdown").style.fontSize = "2em";
      document.getElementById("countdown").style.color = "var(--primary-color)";
    }
  }, 1000);
});
