function shareInvite() {
  if (navigator.share) {
    navigator.share({
      title: 'Ganesh Utsav Nimantran',
      text: 'Aap sabhi ko hamare ghar Ganesh Chaturthi ke paavan avsar par aamantrit kiya jata hai!',
      url: window.location.href,
    });
  } else {
    alert("URL copy karke WhatsApp par share karein: " + window.location.href);
  }
}
