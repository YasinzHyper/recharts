import{R as r}from"./iframe-CjJvU47v.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-nYhTDeA5.js";import{C as d}from"./CartesianGrid-TIme5nFD.js";import{X as c}from"./XAxis-DWRlHZ97.js";import{Y as y}from"./YAxis-B0ocN2TH.js";import{S as h}from"./Scatter-CKK1xo0v.js";import{E as e}from"./ErrorBar-duihScGK.js";import{T as u}from"./Tooltip-CILmvcD-.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ChXKQFoS.js";import"./zIndexSlice-2xiPimMt.js";import"./resolveDefaultProps-BkfJrHUf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-OsGFyRNn.js";import"./index-Df8t_Isu.js";import"./index-BM1Kdwhg.js";import"./axisSelectors-Cp__Wzs4.js";import"./viewport-Detbr-sy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CEMSnDC_.js";import"./index-Dwlk1Iiz.js";import"./renderedTicksSlice-BsrMKgb5.js";import"./index-BgUqIq5B.js";import"./fillDefinitions-FcKfBuCs.js";import"./CartesianChart-DCvOmsGn.js";import"./chartDataContext-ijZG1aSu.js";import"./CategoricalChart-CtWD8LDk.js";import"./getTicks-CPkAROQ1.js";import"./Text-DbBydsH3.js";import"./ZIndexLayer-B_j6ouwU.js";import"./CartesianAxis-DFDXhxxZ.js";import"./tags-1ets24TJ.js";import"./Layer-CESv7OIc.js";import"./Label-COFh-XYn.js";import"./types-CPm3eBXZ.js";import"./zoomAnimationRegistry-vDOc2be2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-C3K48y4f.js";import"./tooltipContext-BnGHKxdA.js";import"./Curve-CoxOw1fg.js";import"./step-CABr1Ukq.js";import"./path-BBMZd4YL.js";import"./Symbols-D6kI3ebu.js";import"./symbol-BzPK1OVM.js";import"./ActiveShapeUtils-DBnPyaNk.js";import"./ErrorBarContext-E5N_CyOS.js";import"./activeRowSelectors-3a4ypSnz.js";import"./activeStyles-HFcTHuUE.js";import"./useAnimationId-D7yx4k1v.js";import"./SetGraphicalItem-C2toU33M.js";import"./useEffectiveDataKey-D60xzewK.js";import"./CSSTransitionAnimate-BlGCNPab.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cd5XmHGr.js";import"./Rectangle--1ejr8mR.js";import"./Sector-Bu8W76Xp.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: Args) => {
    const data = [{
      x: 100,
      y: 200,
      errorY: 30,
      errorX: 30
    }, {
      x: 120,
      y: 100,
      errorY: [500, 30],
      errorX: [200, 30]
    }, {
      x: 170,
      y: 300,
      errorY: [10, 20],
      errorX: 20
    }, {
      x: 140,
      y: 250,
      errorY: 30,
      errorX: 20
    }, {
      x: 150,
      y: 400,
      errorY: [20, 300],
      errorX: 30
    }, {
      x: 110,
      y: 280,
      errorY: 40,
      errorX: 40
    }];
    return <ScatterChart width={400} height={400} margin={{
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }} layout={args.layout}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="stature" unit="cm" allowDataOverflow={args.allowDataOverflow} />
        <YAxis type="number" dataKey="y" name="weight" unit="kg" allowDataOverflow={args.allowDataOverflow} />
        <Scatter name="A school" data={data} fill="blue">
          {/* This ErrorBar does render, but it does not extend the domain of XAxis unfortunately */}
          <ErrorBar dataKey="errorX" width={2} strokeWidth={3} stroke="green" direction="x" />
          <ErrorBar dataKey="errorY" width={4} strokeWidth={2} stroke="red" direction="y" />
        </Scatter>
        <Tooltip cursor={{
        strokeDasharray: '3 3'
      }} />
      </ScatterChart>;
  },
  args: getStoryArgsFromArgsTypesObject(ScatterChartArgs),
  parameters: {
    controls: {
      include: ['layout', 'allowDataOverflow']
    }
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Dr as __namedExportsOrder,Sr as default};
