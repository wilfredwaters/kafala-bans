// The tour of "Kafala Migration Bans": one step per control, in the order a reader
// meets them. Engine: tour.js, the same file in every GIS for Equity app. Steps
// set their own scene through window.APP, so Back and Next work in any order.
(function(){
'use strict';

var STEPS = [
  {at:'#map', say:'Countries in red are the Kafala states, where migrant workers are tied to one employer. Other colors are workers\' countries under a ban: one they put on their own citizens, one a Kafala state put on them, or both. This is January 2015.',
    act:function(){ APP.month(2015, 0); }},
  {at:'#map', say:'Each line links a workers\' country to a Kafala state while a ban is in force. Lines for bans that start this month are bold; older ones fade back. Dashed lines are bans reported but not confirmed.'},
  {at:'#play', say:'Play runs month by month to today. Months with no change go by twice as fast.'},
  {at:'#speed', say:'Change the speed: 1, 2, 4 or half speed.'},
  {at:'#slider', say:'Drag to any month.'},
  {at:'#chart', say:'How many countries were under each kind of ban, month by month. Click or drag on it to go to a month.'},
  {at:'#now', say:'The bans in force this month. New ones slide in; ended ones slide out.'},
  {at:'#details', say:'Point at a country for every ban in the record, start to end, with sources; its lines come forward. Click to keep it here. Here, Indonesia.',
    act:function(){ APP.country('Indonesia'); }},
  {at:'.key', say:'The legend is also the layer list: switch layers off, or tap a category to hide it.'},
  {at:'#list', say:'Every ban in force, with its scope and sources.'},
  {at:'#aboutBtn', say:'Where the record comes from and what it leaves out.'},
  {at:'.dock-tab', say:'Hide either side panel to give the map more room.',
    act:function(){ APP.reset(); }}
];

function start(){ Tour.start(STEPS, {seen:'kafala-tour-seen', done:function(){ APP.reset(); }}); }
document.getElementById('tourBtn').addEventListener('click', start);
})();
