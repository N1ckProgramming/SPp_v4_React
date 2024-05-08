var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var commentSchema = new Schema({
	'content': String,
	'postedBy': {
		type: Schema.Types.ObjectId,
		ref: 'user'
	},
	'views': Number,
	'likedBy': [
		{
			type: Schema.Types.ObjectId, ref: 'user'
		}
	],
	'dislikedBy': [
		{
			type: Schema.Types.ObjectId, ref: 'user'
		}
	]
}, {
    timestamps: true
});


module.exports = mongoose.model('comment', commentSchema);
