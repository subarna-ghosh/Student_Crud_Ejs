const SModel = require("../model/SModel");
class StudentController {
  async showList(req, res) {
    const data = await SModel.find({ isDeleted: false });
    return res.render("list", { data: data });
  }

  async viewForm(req, res) {
    return res.render("create");
  }

  async storeData(req, res) {
    // console.log(req.body)
    const { name, email, phone, city } = req.body;
    const val = new SModel({
      name,
      email,
      phone,
      city,
    });
    const data = await val.save();
    if (data) {
      req.flash("success", "Student added successfully");
      return res.redirect("/api/list");
    } else {
      req.flash('error', 'Something went wrong');
      return res.redirect("/api/viewForm");
    }
  }

  async editView(req, res) {
    const id = req.params.id;
    const data = await SModel.findById(id);
    return res.render("update", { data: data });
  }

  async updateStore(req, res) {
    const id = req.params.id;
    const result = await SModel.findByIdAndUpdate(id, req.body, { new: true });
    req.flash("success", "Updated successfully");
    return res.redirect("/api/list");
  }

  async hardDelete(req, res) {
    const id = req.params.id;
    const del = await SModel.findByIdAndDelete(id);
    req.flash("success", "Student data deleted!");
    return res.redirect("/api/list");
  }

  async softDelete(req, res) {
    try {
      const id = req.params.id;
      const sdel = await SModel.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true },
      );
      req.flash("success", "Moved to Trash!");
      return res.redirect("/api/list");
    } catch (err) {
      console.log(err);
    }
  }

  async showTrash(req, res) {
    const show = await SModel.find({ isDeleted: true });
    return res.render("trash", { show: show });
  }

  async recover(req, res) {
    const id = req.params.id;
    const final = await SModel.findByIdAndUpdate(
      id,
      { isDeleted: false },
      { new: true },
    );
    req.flash("success", "Student data Recovered!");
    return res.redirect("/api/list");
  }
}
module.exports = new StudentController();
