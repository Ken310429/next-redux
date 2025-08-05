'use client'
import dynamic from 'next/dynamic'

const MapView = dynamic(() => import('../../components/MapComponents/MapView'), { ssr: false })

export default function MapPage() {


    return (
        <div>
            <h1>Map page</h1>
            <p>Test leaflet Map</p>
            <MapView />
        </div>
    );
}