import{R as t}from"./iframe-BKpZV1b2.js";import{E as a}from"./RechartsWrapper-CQfQd1iu.js";import{R as p}from"./zIndexSlice-CEXkvKfL.js";import{C as n}from"./ComposedChart-D4xfl0Zf.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-xJEPSZJa.js";import{X as l}from"./XAxis-DTsglH2L.js";import{Y as h}from"./YAxis-BVz1zRyC.js";import{L as c}from"./Legend-WPlyrLUU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8pZNPhK.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DOyrs0bx.js";import"./redux-toolkit.esm-BAVbD7-m.js";import"./index-CU7UYjo3.js";import"./index-BjrGUgUe.js";import"./viewport-B0AxLgCL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CRj6LY-L.js";import"./index-9zLp1Hun.js";import"./renderedTicksSlice-KcxotAMG.js";import"./index-CkQZKZGE.js";import"./fillDefinitions-CN5h_Y6h.js";import"./CartesianChart-ByD1tsWp.js";import"./chartDataContext-CDeXGhJe.js";import"./CategoricalChart-cq_UaSs9.js";import"./once-Cymp7K-m.js";import"./Layer-Oj2fQvjr.js";import"./Curve-0yjwFnBR.js";import"./types-DfBAG7G0.js";import"./step-C1qprHJH.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DjGp22l4.js";import"./useAnimationId-DwyaBTCO.js";import"./dataEntryStyles-C7MBDpNx.js";import"./Label-BiCNcio4.js";import"./Text-D9Rz8TAz.js";import"./ZIndexLayer-vhZAA1wS.js";import"./ActivePoints-BmZWp_OB.js";import"./Dot-Bf2HygXh.js";import"./Symbols-Bg4K23Ko.js";import"./symbol-BU9hquM7.js";import"./activeStyles-e-1sdDrt.js";import"./ErrorBarContext-D4dYgIXP.js";import"./SetGraphicalItem-DZNlVwqT.js";import"./useIsDotOffScreen-DycrXX_E.js";import"./ActiveShapeUtils-YrnqdDbT.js";import"./useEffectiveDataKey-B5FmdtuO.js";import"./CartesianAxis-BVkhwB-M.js";import"./tags-1ets24TJ.js";import"./getTicks-BFdZQeGx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
