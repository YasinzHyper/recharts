import{R as t}from"./iframe-CjJvU47v.js";import{E as a}from"./RechartsWrapper-ChXKQFoS.js";import{R as p}from"./zIndexSlice-2xiPimMt.js";import{C as n}from"./ComposedChart-DJWyFNH6.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-IuXsXSof.js";import{X as l}from"./XAxis-DWRlHZ97.js";import{Y as h}from"./YAxis-B0ocN2TH.js";import{L as c}from"./Legend-f_0BvVU6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BkfJrHUf.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cp__Wzs4.js";import"./redux-toolkit.esm-OsGFyRNn.js";import"./index-Df8t_Isu.js";import"./index-BM1Kdwhg.js";import"./viewport-Detbr-sy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CEMSnDC_.js";import"./index-Dwlk1Iiz.js";import"./renderedTicksSlice-BsrMKgb5.js";import"./index-BgUqIq5B.js";import"./fillDefinitions-FcKfBuCs.js";import"./CartesianChart-DCvOmsGn.js";import"./chartDataContext-ijZG1aSu.js";import"./CategoricalChart-CtWD8LDk.js";import"./once-Cymp7K-m.js";import"./Layer-CESv7OIc.js";import"./Curve-CoxOw1fg.js";import"./types-CPm3eBXZ.js";import"./step-CABr1Ukq.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-vDOc2be2.js";import"./useAnimationId-D7yx4k1v.js";import"./dataEntryStyles-C3K48y4f.js";import"./Label-COFh-XYn.js";import"./Text-DbBydsH3.js";import"./ZIndexLayer-B_j6ouwU.js";import"./ActivePoints-C5HS_qBX.js";import"./Dot-CJPYZA_J.js";import"./Symbols-D6kI3ebu.js";import"./symbol-BzPK1OVM.js";import"./activeStyles-HFcTHuUE.js";import"./ErrorBarContext-E5N_CyOS.js";import"./SetGraphicalItem-C2toU33M.js";import"./useIsDotOffScreen-CIK7ipsJ.js";import"./ActiveShapeUtils-DBnPyaNk.js";import"./useEffectiveDataKey-D60xzewK.js";import"./CartesianAxis-DFDXhxxZ.js";import"./tags-1ets24TJ.js";import"./getTicks-CPkAROQ1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
