import SRSTranslator from './SRSTranslator.mjs'
import { assert } from 'chai'

describe('SRSTranslator', async function () {

  describe('#forward()', () => {
    let transformer = new SRSTranslator()

    it('should convert 2D coordinates', () => {
      assert.deepEqual(
        transformer.forward([683303.518, 247425.762], 'CH1903', 'WGS84'),
        [8.541602004702368, 47.37240457906726]
      )
    })

    it('should preserve "height" component of 3D coordinates', () => {
      assert.deepEqual(
        transformer.forward([683303.518, 247425.762, 300.4], 'CH1903', 'WGS84'),
        [8.541602004702368, 47.37240457906726, 300.4]
      )
    })

    it('should throw on unknown projection', () => {
      assert.throws(() => {
        transformer.forward([2, 3], 'XYZ123', 'WGS84')
      }, /Unknown projection/)
    })

    it('should resolve OGC URN and URI EPSG projection names', () => {
      const variants = [
        'urn:ogc:def:crs,crs:EPSG::2180,crs:PL-KRON86-NH',
        'urn:ogc:def:crs,crs:EPSG::2180,crs:EPSG::5703',
        'urn:ogc:def:crs:EPSG::2180',
        'urn:ogc:def:crs:EPSG:6.12:2180',
        'http://www.opengis.net/def/crs/EPSG/0/2180',
        'http://www.opengis.net/gml/srs/epsg.xml#2180',
      ]
      for (const srs of variants) {
        const result = transformer.forward([500000, 459309.2094033295, 100], srs, 'WGS84')
        assert.closeTo(result[0], 19, 1e-6, srs)
        assert.closeTo(result[1], 52, 1e-6, srs)
        assert.equal(result[2], 100, srs)
      }
    })

    it('should throw on unknown EPSG code in OGC URN', () => {
      assert.throws(() => {
        transformer.forward([2, 3], 'urn:ogc:def:crs:EPSG::99999999', 'WGS84')
      }, /Unknown projection name: "urn:ogc:def:crs:EPSG::99999999"/)
    })
  })

  describe('#constructor()', () => {
    describe('with custom projection definitions', () => {
      let transformer = new SRSTranslator({
        'EPSG:5243': '+proj=lcc +lat_1=48.66666666666666 +lat_2=53.66666666666666 +lat_0=51 +lon_0=10.5 +x_0=0 +y_0=0 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs',
      })

      it('should convert from custom projection', () => {
        assert.deepEqual(
          transformer.forward([195927.24, 172450.97], 'EPSG:5243', 'WGS84'),
          [13.388888936536285, 52.5166670295793]
        )
      })

      it('should resolve OGC URN against custom projection', () => {
        assert.deepEqual(
          transformer.forward([195927.24, 172450.97], 'urn:ogc:def:crs:EPSG::5243', 'WGS84'),
          [13.388888936536285, 52.5166670295793]
        )
      })
    })
  })

})
