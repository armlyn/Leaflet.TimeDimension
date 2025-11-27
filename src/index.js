import L from 'leaflet';
import { Util } from './Util';
import { TimeDimension } from './TimeDimension';
import { Layer } from './Layer';
import { WMS } from './Layer.WMS';
import { GeoJson } from './Layer.GeoJSON';
import { Player } from './Player';
import { Control } from './Control';
import './leaflet.timedimension.control.css';

// Attach to Leaflet namespace for backward compatibility and convenience
L.TimeDimension = TimeDimension;
L.TimeDimension.Util = Util;
L.TimeDimension.Layer = Layer;
L.TimeDimension.Layer.WMS = WMS;
L.TimeDimension.Layer.GeoJson = GeoJson;
L.TimeDimension.Player = Player;
L.Control.TimeDimension = Control;

L.timeDimension = function (options) {
    return new L.TimeDimension(options);
};

L.timeDimension.layer = function(layer, options) {
    return new L.TimeDimension.Layer(layer, options);
};

L.timeDimension.layer.wms = function(layer, options) {
    return new L.TimeDimension.Layer.WMS(layer, options);
};

L.timeDimension.layer.geoJson = function(layer, options) {
    return new L.TimeDimension.Layer.GeoJson(layer, options);
};

L.control.timeDimension = function(options) {
    return new L.Control.TimeDimension(options);
};

// Map init hook
L.Map.addInitHook(function () {
    if (this.options.timeDimension) {
        this.timeDimension = L.timeDimension(this.options.timeDimensionOptions || {});
    }
});

L.Map.addInitHook(function() {
    if (this.options.timeDimensionControl) {
        this.timeDimensionControl = L.control.timeDimension(this.options.timeDimensionControlOptions || {});
        this.addControl(this.timeDimensionControl);
    }
});

export {
    Util,
    TimeDimension,
    Layer,
    WMS,
    GeoJson,
    Player,
    Control
};
