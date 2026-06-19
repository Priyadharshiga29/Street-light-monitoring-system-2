class Complaint {
  constructor(name, street, area, description, latitude, longitude) {
    this.id = Date.now();
    this.name = name;
    this.street = street;
    this.area = area;
    this.description = description;
    this.latitude = latitude;
    this.longitude = longitude;
    this.status = "Pending";
  }
}

module.exports = Complaint;
