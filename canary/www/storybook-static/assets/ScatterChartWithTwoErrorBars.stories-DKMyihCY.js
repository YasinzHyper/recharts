import{R as r}from"./iframe-odmyyXkA.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-DS2NORHo.js";import{C as d}from"./CartesianGrid-Bt03x5M3.js";import{X as c}from"./XAxis-D_LE9NXN.js";import{Y as y}from"./YAxis-DAncBXX1.js";import{S as h}from"./Scatter-Ff7XHoDM.js";import{E as e}from"./ErrorBar-DmX4a7J6.js";import{T as u}from"./Tooltip-4ZDCGCV-.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dmh6BkgP.js";import"./zIndexSlice-BGa8c8vQ.js";import"./resolveDefaultProps-CsCwOl3m.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-st-VCmV0.js";import"./index-1srybQT4.js";import"./index-CE3gbA1c.js";import"./axisSelectors-BY4MbHx5.js";import"./polarAxisSelectors-D_0Zh59T.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CpFVam3b.js";import"./index-DDfaQcMU.js";import"./renderedTicksSlice-OIAyQ9vH.js";import"./index-BtLC2Azz.js";import"./fillDefinitions-9eGEexlI.js";import"./CartesianChart-Ba8IT4Dv.js";import"./chartDataContext-Cy2OAzCj.js";import"./CategoricalChart-DSzJhKcE.js";import"./CartesianAxis-CEngS970.js";import"./tags-1ets24TJ.js";import"./Layer-D4HU0Mm8.js";import"./Text-CbgNmpzC.js";import"./ZIndexLayer-C7wkb09F.js";import"./Label-C8MMZqPe.js";import"./types-BWkqFJhF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DVKBAOX2.js";import"./tooltipContext-BbtBtrek.js";import"./Curve-D5pazv03.js";import"./step-BokTqpjW.js";import"./path-BBMZd4YL.js";import"./Symbols-G-3qTQ2p.js";import"./symbol-BUtRgYTK.js";import"./ActiveShapeUtils-Bkbgwws1.js";import"./ErrorBarContext-D8_s2xPV.js";import"./activeStyles-g7XLZhTA.js";import"./useAnimationId-Cy7FBVNL.js";import"./SetGraphicalItem-lzHK9JP1.js";import"./useEffectiveDataKey-CE1KTdm2.js";import"./zoomAnimationRegistry-Da7qaJ5-.js";import"./CSSTransitionAnimate-B2u0dX5a.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DQqKSN54.js";import"./Rectangle-dI_cn6CZ.js";import"./Sector-fQiwfjAc.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Ar as __namedExportsOrder,Yr as default};
